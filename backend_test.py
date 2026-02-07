import requests
import sys
import json
from datetime import datetime

class AhmedSalesAPITester:
    def __init__(self, base_url="https://wild-treasures.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
        
        result = {
            "test": name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        }
        self.test_results.append(result)
        
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} - {name}")
        if details:
            print(f"    Details: {details}")

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            
            if success:
                try:
                    response_data = response.json()
                    details = f"Status: {response.status_code}"
                    if isinstance(response_data, list):
                        details += f", Items: {len(response_data)}"
                    elif isinstance(response_data, dict) and 'message' in response_data:
                        details += f", Message: {response_data['message']}"
                except:
                    details = f"Status: {response.status_code}"
            else:
                try:
                    error_data = response.json()
                    details = f"Expected {expected_status}, got {response.status_code}. Error: {error_data.get('detail', 'Unknown error')}"
                except:
                    details = f"Expected {expected_status}, got {response.status_code}. Response: {response.text[:100]}"

            self.log_test(name, success, details)
            return success, response.json() if success and response.content else {}

        except Exception as e:
            self.log_test(name, False, f"Exception: {str(e)}")
            return False, {}

    def test_health_check(self):
        """Test API health check"""
        return self.run_test("API Health Check", "GET", "", 200)

    def test_admin_login(self):
        """Test admin login"""
        success, response = self.run_test(
            "Admin Login",
            "POST",
            "admin/login",
            200,
            data={"email": "admin@ahmedsales.com", "password": "admin123"}
        )
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            self.log_test("Admin Token Retrieved", True, "Token stored for authenticated requests")
            return True
        else:
            self.log_test("Admin Token Retrieved", False, "No access token in response")
            return False

    def test_products_endpoints(self):
        """Test all product endpoints"""
        # Test get all products
        success, products = self.run_test("Get All Products", "GET", "products/", 200)
        
        # Test get wholesale products
        self.run_test("Get Wholesale Products", "GET", "products/wholesale", 200)
        
        # Test get retail products  
        self.run_test("Get Retail Products", "GET", "products/retail", 200)
        
        return success, products

    def test_inquiries_endpoints(self):
        """Test inquiry endpoints"""
        # Test create inquiry (public endpoint)
        inquiry_data = {
            "name": "Test Customer",
            "email": "test@example.com",
            "phone": "+91 9876543210",
            "company": "Test Company",
            "product": "Salai",
            "quantity": "50 kg",
            "message": "Test inquiry for bulk order"
        }
        
        success, inquiry = self.run_test(
            "Create Inquiry (Public)",
            "POST",
            "inquiries/",
            200,
            data=inquiry_data
        )
        
        # Test get all inquiries (admin only)
        if self.token:
            self.run_test("Get All Inquiries (Admin)", "GET", "inquiries/", 200)
        
        return success, inquiry

    def test_admin_product_management(self):
        """Test admin product CRUD operations"""
        if not self.token:
            self.log_test("Admin Product Management", False, "No admin token available")
            return False
        
        # Test create product
        product_data = {
            "name": "Test Product",
            "category": "Test Category",
            "description": "Test product description",
            "displayImage": "https://example.com/test.jpg",
            "realImages": ["https://example.com/real1.jpg"],
            "minOrder": "10 kg",
            "packaging": "Test packaging",
            "uses": "Test uses",
            "isRetail": False,
            "available": True
        }
        
        success, product = self.run_test(
            "Create Product (Admin)",
            "POST",
            "products/",
            200,
            data=product_data
        )
        
        if success and 'id' in product:
            product_id = product['id']
            
            # Test get single product
            self.run_test(
                "Get Single Product",
                "GET",
                f"products/{product_id}",
                200
            )
            
            # Test update product
            update_data = {
                "name": "Updated Test Product",
                "description": "Updated description"
            }
            
            self.run_test(
                "Update Product (Admin)",
                "PUT",
                f"products/{product_id}",
                200,
                data=update_data
            )
            
            # Test delete product
            self.run_test(
                "Delete Product (Admin)",
                "DELETE",
                f"products/{product_id}",
                200
            )
        
        return success

    def test_admin_inquiry_management(self):
        """Test admin inquiry management"""
        if not self.token:
            self.log_test("Admin Inquiry Management", False, "No admin token available")
            return False
        
        # First create an inquiry to manage
        inquiry_data = {
            "name": "Admin Test Customer",
            "email": "admintest@example.com", 
            "phone": "+91 9876543211",
            "product": "Gond",
            "message": "Admin test inquiry"
        }
        
        success, inquiry = self.run_test(
            "Create Inquiry for Admin Test",
            "POST",
            "inquiries/",
            200,
            data=inquiry_data
        )
        
        if success and 'id' in inquiry:
            inquiry_id = inquiry['id']
            
            # Test get single inquiry
            self.run_test(
                "Get Single Inquiry (Admin)",
                "GET",
                f"inquiries/{inquiry_id}",
                200
            )
            
            # Test update inquiry status
            self.run_test(
                "Update Inquiry Status (Admin)",
                "PUT",
                f"inquiries/{inquiry_id}/status",
                200,
                data={"status": "contacted"}
            )
        
        return success

def main():
    print("🚀 Starting Ahmed Sales API Testing...")
    print("=" * 60)
    
    tester = AhmedSalesAPITester()
    
    # Test sequence
    print("\n📡 Testing API Health...")
    tester.test_health_check()
    
    print("\n🔐 Testing Admin Authentication...")
    admin_login_success = tester.test_admin_login()
    
    print("\n📦 Testing Product Endpoints...")
    tester.test_products_endpoints()
    
    print("\n📝 Testing Inquiry Endpoints...")
    tester.test_inquiries_endpoints()
    
    if admin_login_success:
        print("\n🛠️ Testing Admin Product Management...")
        tester.test_admin_product_management()
        
        print("\n📋 Testing Admin Inquiry Management...")
        tester.test_admin_inquiry_management()
    else:
        print("\n⚠️ Skipping admin tests - login failed")
    
    # Print final results
    print("\n" + "=" * 60)
    print("📊 TEST SUMMARY")
    print("=" * 60)
    print(f"Total Tests: {tester.tests_run}")
    print(f"Passed: {tester.tests_passed}")
    print(f"Failed: {tester.tests_run - tester.tests_passed}")
    print(f"Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    # Save detailed results
    with open('/app/backend_test_results.json', 'w') as f:
        json.dump({
            "summary": {
                "total_tests": tester.tests_run,
                "passed_tests": tester.tests_passed,
                "failed_tests": tester.tests_run - tester.tests_passed,
                "success_rate": (tester.tests_passed/tester.tests_run)*100
            },
            "test_results": tester.test_results
        }, f, indent=2)
    
    print(f"\n📄 Detailed results saved to: /app/backend_test_results.json")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())