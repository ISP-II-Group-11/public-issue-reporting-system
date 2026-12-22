import 'package:dio/dio.dart';

class ApiException implements Exception {
  final String message;
  ApiException(this.message);

  @override
  String toString() {
    return message;
  }

  factory ApiException.fromDio(DioException e) {
    final data = e.response?.data;

    if (data is Map && data['message'] != null) {
      return ApiException(data['message'].toString());
    }

    if (e.type == DioExceptionType.connectionTimeout ||
        e.type == DioExceptionType.connectionError) {
      return ApiException("Can't connect to the server. Check your internet.");
    }

    return ApiException("Something went wrong. Please try again.");
  }
}
