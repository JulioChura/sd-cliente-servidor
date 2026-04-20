import unittest
from app import db
from test.base import BaseTestCase
from app.api.models.user import User

class TestUserService(BaseTestCase):
    def test_register_user(self):
        with self.client:
            response = self.client.post('/api/users/register', json={
                'username': 'testuser',
                'email': 'test@example.com',
                'password': 'testpass'
            })
            self.assertEqual(response.status_code, 201)

    def test_login_user(self):
        user = User(username='testuser2', email='test2@example.com')
        user.set_password('testpass2')
        db.session.add(user)
        db.session.commit()
        with self.client:
            response = self.client.post('/api/users/login', json={
                'username': 'testuser2',
                'password': 'testpass2'
            })
            self.assertEqual(response.status_code, 200)
            self.assertIn('token', response.get_json())

    def test_forgot_password(self):
        user = User(username='testuser3', email='test3@example.com')
        user.set_password('testpass3')
        db.session.add(user)
        db.session.commit()
        with self.client:
            response = self.client.post('/api/users/forgot-password', json={
                'email': 'test3@example.com'
            })
            self.assertEqual(response.status_code, 200)

    def test_reset_password(self):
        user = User(username='testuser4', email='test4@example.com')
        user.set_password('oldpass')
        db.session.add(user)
        db.session.commit()
        # Simular token
        reset_token = 'dummy-token'
        with self.client:
            response = self.client.post('/api/users/reset-password', json={
                'email': 'test4@example.com',
                'new_password': 'newpass',
                'reset_token': reset_token
            })
            self.assertEqual(response.status_code, 200)

if __name__ == '__main__':
    unittest.main()
