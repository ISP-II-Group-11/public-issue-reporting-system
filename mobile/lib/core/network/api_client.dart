import 'package:dio/dio.dart';
import 'package:public_issue_reporting/core/config/env.dart';
import 'package:public_issue_reporting/core/network/auth_interceptor.dart';

class ApiClient {
  static final Dio dio = Dio(
    BaseOptions(
      baseUrl: Env.apiBaseUrl,
      connectTimeout: Duration(seconds: 30),
      receiveTimeout: Duration(seconds: 60),
    ),
  )..interceptors.add(AuthInterceptor());
}
