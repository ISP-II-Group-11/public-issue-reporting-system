import 'package:dio/dio.dart';
import 'package:public_issue_reporting/core/network/api_client.dart';
import 'package:public_issue_reporting/core/network/api_endpoints.dart';
import 'package:public_issue_reporting/core/network/api_exception.dart';
import 'package:public_issue_reporting/core/storage/token_storage.dart';
import 'package:public_issue_reporting/shared/models/user.dart';

class AuthService {
  static Future<void> register({
    required String email,
    required String name,
    required String password,
    required String confirmPassword,
  }) async {
    try {
      await ApiClient.dio.post(
        ApiEndpoints.citizenRegister,
        data: {
          'email': email,
          'name': name,
          'password': password,
          'confirmPassword': confirmPassword,
        },
      );
    } on DioException catch (e) {
      throw ApiException.fromDio(e);
    }
  }

  static Future<void> verifyOtp(String email, String otp) async {
    try {
      await ApiClient.dio.post(
        ApiEndpoints.citizenVerifyOtp,
        data: {'email': email, 'otp': otp},
      );
    } on DioException catch (e) {
      throw ApiException.fromDio(e);
    }
  }

  static Future<User> login(String email, String password) async {
    try {
      final response = await ApiClient.dio.post(
        ApiEndpoints.citizenLogin,
        data: {'email': email, 'password': password},
      );

      final data = response.data['data'];

      await TokenStorage.saveToken(data['userAccessToken']);

      return User.fromJson(data['user']);
    } on DioException catch (e) {
      throw ApiException.fromDio(e);
    }
  }

  static Future<void> logout() async {
    try {
      await ApiClient.dio.post(ApiEndpoints.citizenLogout);
    } on DioException catch (e) {
      throw ApiException.fromDio(e);
    } finally {
      await TokenStorage.deleteToken();
    }
  }
}
