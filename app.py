from flask import Flask, render_template, request, redirect, url_for, jsonify
import os
import pandas as pd
import matplotlib.pyplot as plt

app = Flask(__name__)
app.config['UPLOAD_FOLDER'] = 'uploads'

# Página principal
@app.route('/')
def index():
    return render_template('index.html')

# Subir archivo CSV
@app.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return "No se encontró archivo", 400
    file = request.files['file']
    if file.filename == '':
        return "Archivo vacío", 400
    if file and file.filename.endswith('.csv'):
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], file.filename)
        file.save(filepath)

        # Procesar datos con pandas
        df = pd.read_csv(filepath)

        # Crear un gráfico básico con matplotlib
        plt.figure()
        df.iloc[:,0].value_counts().plot(kind='bar')
        plt.title("Ejemplo con primera columna")
        plt.xlabel("Categoría")
        plt.ylabel("Frecuencia")
        graph_path = os.path.join('static', 'grafico.png')
        plt.savefig(graph_path)
        plt.close()

        # Convertir dataframe a JSON para Chart.js
        data_json = {
            "labels": df.iloc[:,0].astype(str).tolist(),
            "values": df.iloc[:,1].tolist() if df.shape[1] > 1 else []
        }

        return jsonify(data_json)

    return "Formato no soportado. Solo CSV.", 400

if __name__ == "__main__":
    os.makedirs("uploads", exist_ok=True)
    app.run(debug=True)
