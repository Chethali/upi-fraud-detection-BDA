from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
import os
import pandas as pd
import uuid
from werkzeug.utils import secure_filename

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": ["http://localhost:3000", "http://localhost:5000", "*"]}})

# Upload config
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 500 * 1024 * 1024  # 50 MB
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Serve frontend
@app.route('/')
def index():
    return render_template('index.html')


# File upload API
@app.route('/api/upload', methods=['POST'])
def upload_file():
    try:
        if 'file' not in request.files:
            return jsonify({'success': False, 'error': 'No file uploaded'}), 400
        
        file = request.files['file']
        if file.filename == '':
            return jsonify({'success': False, 'error': 'No file selected'}), 400
        
        # Save file with unique name
        filename = f"{uuid.uuid4().hex[:8]}_{secure_filename(file.filename)}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)

        # Read CSV
        df = pd.read_csv(filepath)
        df['amount'] = pd.to_numeric(df['Amount'] if 'Amount' in df.columns else df.columns[0], errors='coerce').fillna(1000)

        # Stats
        stats = {
            'total_transactions': len(df),
            'total_amount': float(df['amount'].sum()),
            'avg_amount': float(df['amount'].mean())
        }

        # Simple anomaly detection: top 5% amounts
        threshold = df['amount'].quantile(0.95)
        anomalies_df = df[df['amount'] > threshold].head(20)
        anomalies = anomalies_df[['amount']].to_dict('records')

        return jsonify({
            'success': True,
            'filename': filename,
            'stats': stats,
            'anomalies_count': len(anomalies_df),
            'anomalies': anomalies
        })
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/results/<filename>', methods=['GET'])
def get_results(filename):
    """Return analysis for a previously uploaded CSV"""
    try:
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        if not os.path.exists(filepath):
            return jsonify({'success': False, 'error': 'File not found'}), 404

        # Read CSV
        df = pd.read_csv(filepath)

        # Ensure amount column exists
        if 'Amount' in df.columns:
            df['amount'] = pd.to_numeric(df['Amount'], errors='coerce').fillna(1000)
        else:
            df['amount'] = pd.to_numeric(df.iloc[:, 0], errors='coerce').fillna(1000)

        # Compute basic stats
        stats = {
            'total_transactions': len(df),
            'total_amount': float(df['amount'].sum()),
            'avg_amount': float(df['amount'].mean())
        }

        # Simple anomaly detection (top 5% amounts)
        threshold = df['amount'].quantile(0.95)
        anomalies_df = df[df['amount'] > threshold].head(20)

        # Add optional fields if present
        anomalies = []
        for _, row in anomalies_df.iterrows():
            anomalies.append({
                'amount': float(row['amount']),
                'payer': row.get('Payer', 'N/A'),
                'payee': row.get('Payee', row.get('Merchant', 'N/A')),
                'anomaly_score': round((row['amount'] / stats['avg_amount']), 2)  # simple score
            })

        return jsonify({
            'success': True,
            'filename': filename,
            'stats': stats,
            'anomalies_count': len(anomalies_df),
            'anomalies': anomalies
        })

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    print("🚀 UPI Fraud Detection BDA API Running on http://localhost:5000 https://localhost:3000")
    app.run(debug=True, host='0.0.0.0', port=5000)
