import joblib
vec = joblib.load('feedback/ml_models/vectorizer.pkl')
model = joblib.load('feedback/ml_models/emotion_model.pkl')
le = joblib.load('feedback/ml_models/label_encoder.pkl')

def predict(text):
    t = vec.transform([text])
    p = model.predict(t)
    return le.inverse_transform(p)[0]


