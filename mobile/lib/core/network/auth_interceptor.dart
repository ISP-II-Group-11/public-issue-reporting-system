import 'package:dio/dio.dart';
import 'package:public_issue_reporting/core/storage/token_storage.dart';

class AuthInterceptor extends Interceptor {
  @override
  Future<void> onRequest(
    RequestOptions options,
    RequestInterceptorHandler handler,
  ) async {
    final token = await TokenStorage.getToken();
    if (token != null) options.headers['Authorization'] = 'Bearer $token';
    print('Headers: ${options.headers}');
    handler.next(options);
  }
}
