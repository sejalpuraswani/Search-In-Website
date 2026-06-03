"""Backend API tests for Search-In website (health + contact CRUD/validation)."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://search-in-preview.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ----- Health -----
def test_health_ok(client):
    r = client.get(f"{API}/health", timeout=15)
    assert r.status_code == 200
    data = r.json()
    assert data.get("status") == "ok"
    assert "time" in data


# ----- Contact: success -----
def test_contact_create_success(client):
    payload = {
        "full_name": "TEST_Jane Doe",
        "work_email": "test_jane@example.com",
        "phone": "+91 9999999999",
        "company": "TEST Co",
        "service_interested": "IT Services & Consulting",
        "project_budget": "₹1L–₹5L",
        "message": "We need help building a custom CRM solution for our company.",
    }
    r = client.post(f"{API}/contact", json=payload, timeout=20)
    assert r.status_code == 201, r.text
    data = r.json()
    assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
    assert "created_at" in data
    assert data["full_name"] == payload["full_name"]
    assert data["work_email"] == payload["work_email"]
    assert data["service_interested"] == payload["service_interested"]
    assert data["message"] == payload["message"]


# ----- Contact: list -----
def test_contact_list_returns_recent(client):
    r = client.get(f"{API}/contact", timeout=20)
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    assert len(items) >= 1
    # Most recent first - the test_jane inquiry should be near top
    emails = [i.get("work_email") for i in items[:10]]
    assert "test_jane@example.com" in emails


# ----- Contact: validation -----
def test_contact_missing_required_fields(client):
    r = client.post(f"{API}/contact", json={"phone": "123"}, timeout=15)
    assert r.status_code == 422


def test_contact_invalid_email(client):
    payload = {
        "full_name": "Bad Email",
        "work_email": "not-an-email",
        "service_interested": "AMC Plan",
        "message": "This is a valid length message for testing.",
    }
    r = client.post(f"{API}/contact", json=payload, timeout=15)
    assert r.status_code == 422


def test_contact_message_too_short(client):
    payload = {
        "full_name": "Short Msg",
        "work_email": "short@example.com",
        "service_interested": "AMC Plan",
        "message": "short",
    }
    r = client.post(f"{API}/contact", json=payload, timeout=15)
    assert r.status_code == 422
