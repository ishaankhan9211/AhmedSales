import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
import logging

logger = logging.getLogger(__name__)

COMPANY_EMAIL = "ahmedsalestms@gmail.com"
COMPANY_NAME = "Ahmed Sales"

async def send_inquiry_email(inquiry_data: dict):
    """
    Send email notification when new inquiry is received
    Note: For production, configure SMTP settings in environment variables
    """
    try:
        # Email configuration (to be set in production)
        smtp_server = os.getenv("SMTP_SERVER", "smtp.gmail.com")
        smtp_port = int(os.getenv("SMTP_PORT", "587"))
        smtp_username = os.getenv("SMTP_USERNAME", "")
        smtp_password = os.getenv("SMTP_PASSWORD", "")
        
        # If SMTP not configured, just log the inquiry
        if not smtp_username or not smtp_password:
            logger.info(f"New inquiry received: {inquiry_data['name']} - {inquiry_data['email']}")
            logger.info(f"Product: {inquiry_data['product']}, Message: {inquiry_data['message']}")
            return
        
        # Create email message
        message = MIMEMultipart("alternative")
        message["Subject"] = f"New Inquiry from {inquiry_data['name']} - {COMPANY_NAME}"
        message["From"] = smtp_username
        message["To"] = COMPANY_EMAIL
        
        # Email body
        html = f"""
        <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
                    <h2 style="color: #059669; border-bottom: 2px solid #059669; padding-bottom: 10px;">
                        New Inquiry Received
                    </h2>
                    
                    <div style="margin: 20px 0;">
                        <h3 style="color: #059669;">Customer Details:</h3>
                        <p><strong>Name:</strong> {inquiry_data['name']}</p>
                        <p><strong>Email:</strong> <a href="mailto:{inquiry_data['email']}">{inquiry_data['email']}</a></p>
                        <p><strong>Phone:</strong> <a href="tel:{inquiry_data['phone']}">{inquiry_data['phone']}</a></p>
                        {f"<p><strong>Company:</strong> {inquiry_data.get('company', 'N/A')}</p>" if inquiry_data.get('company') else ""}
                    </div>
                    
                    <div style="margin: 20px 0; padding: 15px; background-color: #f0fdf4; border-left: 4px solid #059669;">
                        <h3 style="color: #059669; margin-top: 0;">Inquiry Details:</h3>
                        <p><strong>Product Interest:</strong> {inquiry_data['product']}</p>
                        {f"<p><strong>Quantity:</strong> {inquiry_data.get('quantity', 'N/A')}</p>" if inquiry_data.get('quantity') else ""}
                        <p><strong>Message:</strong></p>
                        <p style="padding: 10px; background-color: white; border-radius: 5px;">
                            {inquiry_data['message']}
                        </p>
                    </div>
                    
                    <div style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666;">
                        <p>Received on: {inquiry_data['createdAt']}</p>
                        <p style="font-size: 12px;">This is an automated notification from {COMPANY_NAME} website</p>
                    </div>
                </div>
            </body>
        </html>
        """
        
        part = MIMEText(html, "html")
        message.attach(part)
        
        # Send email
        with smtplib.SMTP(smtp_server, smtp_port) as server:
            server.starttls()
            server.login(smtp_username, smtp_password)
            server.send_message(message)
        
        logger.info(f"Inquiry email sent successfully to {COMPANY_EMAIL}")
        
    except Exception as e:
        logger.error(f"Failed to send inquiry email: {str(e)}")
        # Don't raise exception - inquiry is already saved to database
