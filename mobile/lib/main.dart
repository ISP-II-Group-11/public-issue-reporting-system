import 'package:material_ui/material_ui.dart';
import 'package:public_issue_reporting/core/router/app_router.dart';
import 'package:public_issue_reporting/core/theme/app_theme.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  // This widget is the root of your application.
  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'Public Issue Reporting',
      theme: AppTheme.light,
      routerConfig: AppRouter.router,
    );
  }
}
