# Add this method to integrate Spark processing
from backend.spark_processor import SparkProcessor

class DataProcessor:
    # ... existing code ...
    
    def process_with_spark(self):
        """BDA Feature: Process with Apache Spark for scalability"""
        spark_processor = SparkProcessor(self.filepath)
        self.spark_stats = spark_processor.compute_summary_stats()
        self.top_merchants = spark_processor.get_top_merchants()
        spark_processor.stop()
        return self.spark_stats
    
    def get_summary_stats(self):
        """Enhanced stats with Spark comparison"""
        stats = super().get_summary_stats()
        if hasattr(self, 'spark_stats'):
            stats['spark_total_amount'] = self.spark_stats['total_amount']
        return stats
