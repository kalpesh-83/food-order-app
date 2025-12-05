import razorpay
from app.core.config import settings
from typing import Dict, Any

# Initialize Razorpay client
razorpay_client = None

def get_razorpay_client():
    global razorpay_client
    if razorpay_client is None:
        razorpay_client = razorpay.Client(
            auth=(settings.RAZORPAY_KEY_ID, settings.RAZORPAY_KEY_SECRET)
        )
    return razorpay_client

def create_payment_order(amount: float, currency: str = "INR", order_id: str = None) -> Dict[str, Any]:
    """
    Create a Razorpay order
    """
    client = get_razorpay_client()
    data = {
        "amount": int(amount * 100),  # Convert to paise
        "currency": currency,
        "receipt": order_id or "receipt_001",
    }
    order = client.order.create(data=data)
    return order

def verify_payment_signature(payment_id: str, order_id: str, signature: str) -> bool:
    """
    Verify Razorpay payment signature
    """
    client = get_razorpay_client()
    try:
        client.utility.verify_payment_signature({
            'razorpay_order_id': order_id,
            'razorpay_payment_id': payment_id,
            'razorpay_signature': signature
        })
        return True
    except Exception:
        return False

def capture_payment(payment_id: str, amount: float) -> Dict[str, Any]:
    """
    Capture a payment
    """
    client = get_razorpay_client()
    return client.payment.capture(payment_id, int(amount * 100))

