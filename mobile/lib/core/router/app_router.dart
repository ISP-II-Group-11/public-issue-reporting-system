import 'package:go_router/go_router.dart';
import 'package:public_issue_reporting/features/auth/screens/login_screen.dart';
import 'package:public_issue_reporting/features/auth/screens/register_screen.dart';
import 'package:public_issue_reporting/features/auth/screens/verify_email_screen.dart';
import 'package:public_issue_reporting/features/citizen/screens/citizen_home_screen.dart';

class AppRouter {
  static final GoRouter router = GoRouter(
    initialLocation: '/login',
    routes: [
      GoRoute(path: '/login', builder: (context, state) => const LoginScreen()),
      GoRoute(
        path: '/register',
        builder: (context, state) => const RegisterScreen(),
      ),
      GoRoute(
        path: '/verify-email',
        builder: (context, state) =>
            VerifyEmailScreen(email: state.extra as String),
      ),
      GoRoute(
        path: '/citizen-home',
        builder: (context, state) => const CitizenHomeScreen(),
      ),
    ],
  );
}
