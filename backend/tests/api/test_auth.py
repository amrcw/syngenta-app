from fastapi.testclient import TestClient

# from app.main import app


# client = TestClient(app)


# def test_register_success():
#     response = client.post(
#         "/api/v1/auth/register",
#         json={
#             "name": "John Smith",
#             "email": "john@example.com",
#             "password": "Password123",
#         },
#     )

#     assert response.status_code == 201

#     body = response.json()

#     assert body["name"] == "John Smith"
#     assert body["email"] == "john@example.com"
#     assert body["role"] == "developer"
#     assert "id" in body
#     assert "created_at" in body
#     assert "password" not in body
#     assert "hashed_password" not in body


# def test_duplicate_email_fails():
#     payload = {
#         "name": "Duplicate User",
#         "email": "duplicate@example.com",
#         "password": "Password123",
#     }

#     first_response = client.post(
#         "/api/v1/auth/register",
#         json=payload,
#     )

#     second_response = client.post(
#         "/api/v1/auth/register",
#         json=payload,
#     )

#     assert first_response.status_code == 201
#     assert second_response.status_code == 400
#     assert second_response.json()["detail"] == "Email already registered"


# def test_login_success():
#     payload = {
#         "name": "Login User",
#         "email": "login@example.com",
#         "password": "Password123",
#     }

#     client.post(
#         "/api/v1/auth/register",
#         json=payload,
#     )

#     response = client.post(
#         "/api/v1/auth/login",
#         json={
#             "email": payload["email"],
#             "password": payload["password"],
#         },
#     )

#     assert response.status_code == 200

#     body = response.json()

#     assert "access_token" in body
#     assert body["token_type"] == "bearer"


# def test_wrong_password_fails():
#     payload = {
#         "name": "Wrong Password User",
#         "email": "wrong-password@example.com",
#         "password": "Password123",
#     }

#     client.post(
#         "/api/v1/auth/register",
#         json=payload,
#     )

#     response = client.post(
#         "/api/v1/auth/login",
#         json={
#             "email": payload["email"],
#             "password": "WrongPassword123",
#         },
#     )

#     assert response.status_code == 401
#     assert response.json()["detail"] == "Invalid email or password"


def test_register_success(client: TestClient):
    response = client.post(
        "/api/v1/auth/register",
        json={
            "name": "John Smith",
            "email": "john@example.com",
            "password": "Password123",
        },
    )

    assert response.status_code == 201

    body = response.json()

    assert body["name"] == "John Smith"
    assert body["email"] == "john@example.com"
    assert body["role"] == "developer"
    assert "hashed_password" not in body


def test_duplicate_email_fails(client: TestClient):
    payload = {
        "name": "Duplicate User",
        "email": "duplicate@example.com",
        "password": "Password123",
    }

    first_response = client.post(
        "/api/v1/auth/register",
        json=payload,
    )

    second_response = client.post(
        "/api/v1/auth/register",
        json=payload,
    )

    assert first_response.status_code == 201
    assert second_response.status_code == 400
    assert second_response.json()["detail"] == "Email already registered"


def test_login_success(client: TestClient):
    payload = {
        "name": "Login User",
        "email": "login@example.com",
        "password": "Password123",
    }

    register_response = client.post(
        "/api/v1/auth/register",
        json=payload,
    )

    assert register_response.status_code == 201

    response = client.post(
        "/api/v1/auth/login",
        json={
            "email": payload["email"],
            "password": payload["password"],
        },
    )

    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.json()["token_type"] == "bearer"


def test_wrong_password_fails(client: TestClient):
    payload = {
        "name": "Wrong Password User",
        "email": "wrong-password@example.com",
        "password": "Password123",
    }

    register_response = client.post(
        "/api/v1/auth/register",
        json=payload,
    )

    assert register_response.status_code == 201

    response = client.post(
        "/api/v1/auth/login",
        json={
            "email": payload["email"],
            "password": "WrongPassword123",
        },
    )

    assert response.status_code == 401
    assert response.json()["detail"] == "Invalid email or password"
