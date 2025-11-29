from flask import Flask, request, jsonify
from flask_cors import CORS
import bcrypt
import jwt
import datetime

app = Flask(__name__)
CORS(app)

SECRET_KEY = "mysecretkey"  # keep it secret in real apps
users = []  # temporary storage for users

# Home route
@app.route("/")
def home():
    return "Flask server is running!"

# Registration route
@app.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    # Check if user exists
    if any(user["email"] == email for user in users):
        return jsonify({"message": "User already exists"}), 400

    # Hash password
    hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

    # Store user
    users.append({"email": email, "password": hashed_password})
    return jsonify({"message": "User registered successfully"}), 200

# Login route
@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    # Find user
    user = next((u for u in users if u["email"] == email), None)
    if not user:
        return jsonify({"message": "User not found"}), 400

    # Check password
    if not bcrypt.checkpw(password.encode('utf-8'), user["password"]):
        return jsonify({"message": "Invalid password"}), 400

    # Create JWT token
    token = jwt.encode(
        {"email": email, "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=1)},
        SECRET_KEY,
        algorithm="HS256"
    )
    return jsonify({"token": token}), 200

if __name__ == "__main__":
    app.run(port=5000, debug=True)
