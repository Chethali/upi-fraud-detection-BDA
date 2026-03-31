from pyspark.sql import SparkSession
from pyspark.sql.functions import col, to_timestamp, hour, count, sum as spark_sum, avg, max as spark_max
from pyspark.sql.types import StructType, StructField, StringType, DoubleType, TimestampType
import pandas as pd

class SparkProcessor:
    def __init__(self, filepath):
        self.spark = SparkSession.builder \
            .appName("UPIFraudDetection") \
            .config("spark.sql.adaptive.enabled", "true") \
            .config("spark.sql.adaptive.coalescePartitions.enabled", "true") \
            .getOrCreate()
        self.df = self.load_data(filepath)
    
    def load_data(self, filepath):
        """Load and schema-infer CSV with Spark"""
        schema = StructType([
            StructField("amount", DoubleType(), True),
            StructField("date", StringType(), True),
            StructField("payer", StringType(), True),
            StructField("payee", StringType(), True),
            StructField("merchant", StringType(), True)
        ])
        
        df = self.spark.read.option("header", "true").csv(filepath, inferSchema=True)
        return df
    
    def process_transactions(self):
        """Big Data Processing Pipeline"""
        # Data cleaning and transformations
        processed_df = self.df \
            .withColumn("amount_clean", col("amount").cast("double")) \
            .withColumn("date_clean", to_timestamp(col("date"), "yyyy-MM-dd")) \
            .withColumn("hour", hour(col("date_clean"))) \
            .filter(col("amount_clean").isNotNull()) \
            .withColumn("is_high_value", 
                       (col("amount_clean") > col("amount_clean").approxQuantile(0.95, 1)[0]).cast("int"))
        
        return processed_df
    
    def compute_summary_stats(self):
        """Compute summary statistics using Spark"""
        stats = self.df.agg(
            spark_sum("amount").alias("total_amount"),
            spark_avg("amount").alias("avg_amount"),
            spark_max("amount").alias("max_amount"),
            count("*").alias("total_transactions")
        ).collect()[0]
        
        return {
            'total_transactions': stats['total_transactions'],
            'total_amount': float(stats['total_amount']),
            'avg_amount': float(stats['avg_amount']),
            'max_amount': float(stats['max_amount'])
        }
    
    def get_top_merchants(self, top_n=10):
        """Get top merchants using Spark"""
        return self.df.groupBy("merchant") \
                     .agg(spark_sum("amount").alias("total_amount")) \
                     .orderBy(col("total_amount").desc()) \
                     .limit(top_n) \
                     .toPandas()
    
    def stop(self):
        self.spark.stop()
