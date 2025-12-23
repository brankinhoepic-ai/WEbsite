import requests
import sys
from datetime import datetime

class KingQueenAPITester:
    def __init__(self, base_url="https://pro-ebook-store.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    if isinstance(response_data, list):
                        print(f"   Response: List with {len(response_data)} items")
                    else:
                        print(f"   Response keys: {list(response_data.keys()) if isinstance(response_data, dict) else 'Not a dict'}")
                except:
                    print(f"   Response: {response.text[:100]}...")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}...")
                self.failed_tests.append({
                    "test": name,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "response": response.text[:200]
                })

            return success, response.json() if success and response.text else {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "error": str(e)
            })
            return False, {}

    def test_root_endpoint(self):
        """Test API root endpoint"""
        return self.run_test("API Root", "GET", "", 200)

    def test_get_all_products(self):
        """Test getting all products"""
        success, response = self.run_test("Get All Products", "GET", "products", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} products")
            if len(response) > 0:
                product = response[0]
                required_fields = ['id', 'name_pt', 'price', 'category', 'image_url']
                missing_fields = [field for field in required_fields if field not in product]
                if missing_fields:
                    print(f"   ⚠️  Missing fields in product: {missing_fields}")
                else:
                    print(f"   ✅ Product structure looks good")
        return success, response

    def test_get_categories(self):
        """Test getting categories"""
        success, response = self.run_test("Get Categories", "GET", "categories", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} categories")
            expected_categories = ['wallet_men', 'wallet_women', 'card_holder', 'watch', 'handbag', 'bracelet']
            found_categories = [cat.get('id') for cat in response]
            missing = [cat for cat in expected_categories if cat not in found_categories]
            if missing:
                print(f"   ⚠️  Missing categories: {missing}")
            else:
                print(f"   ✅ All expected categories found")
        return success, response

    def test_get_featured_products(self):
        """Test getting featured products"""
        success, response = self.run_test("Get Featured Products", "GET", "featured-products", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} featured products")
            featured_count = sum(1 for p in response if p.get('is_featured'))
            print(f"   Products marked as featured: {featured_count}")
        return success, response

    def test_get_new_arrivals(self):
        """Test getting new arrivals"""
        success, response = self.run_test("Get New Arrivals", "GET", "new-arrivals", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} new arrivals")
            new_count = sum(1 for p in response if p.get('is_new'))
            print(f"   Products marked as new: {new_count}")
        return success, response

    def test_get_single_product(self, product_id="1"):
        """Test getting a single product"""
        success, response = self.run_test(f"Get Product {product_id}", "GET", f"products/{product_id}", 200)
        if success:
            print(f"   Product name: {response.get('name_pt', 'N/A')}")
            print(f"   Product price: R$ {response.get('price', 'N/A')}")
        return success, response

    def test_product_filtering(self):
        """Test product filtering by category"""
        success, response = self.run_test("Filter Products by Category", "GET", "products?category=wallet_men", 200)
        if success and isinstance(response, list):
            print(f"   Found {len(response)} wallet_men products")
            wrong_category = [p for p in response if p.get('category') != 'wallet_men']
            if wrong_category:
                print(f"   ⚠️  Found products with wrong category: {len(wrong_category)}")
            else:
                print(f"   ✅ All products have correct category")
        return success, response

    def test_nonexistent_product(self):
        """Test getting a non-existent product"""
        return self.run_test("Get Non-existent Product", "GET", "products/999", 404)

def main():
    print("🚀 Starting King & Queen API Tests")
    print("=" * 50)
    
    tester = KingQueenAPITester()
    
    # Run all tests
    print("\n📋 Running API Tests...")
    
    # Basic API tests
    tester.test_root_endpoint()
    
    # Product tests
    success, products = tester.test_get_all_products()
    if success and products:
        # Test with first product ID
        first_product_id = products[0].get('id')
        if first_product_id:
            tester.test_get_single_product(first_product_id)
    
    # Category tests
    tester.test_get_categories()
    
    # Featured and new products
    tester.test_get_featured_products()
    tester.test_get_new_arrivals()
    
    # Filtering tests
    tester.test_product_filtering()
    
    # Error handling tests
    tester.test_nonexistent_product()
    
    # Print results
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {tester.tests_passed}/{tester.tests_run} passed")
    
    if tester.failed_tests:
        print("\n❌ Failed Tests:")
        for failure in tester.failed_tests:
            if 'error' in failure:
                print(f"   - {failure.get('test', 'Unknown')}: {failure.get('error')}")
            else:
                print(f"   - {failure.get('test', 'Unknown')}: Expected {failure.get('expected')}, got {failure.get('actual')}")
    
    success_rate = (tester.tests_passed / tester.tests_run) * 100 if tester.tests_run > 0 else 0
    print(f"\n🎯 Success Rate: {success_rate:.1f}%")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())