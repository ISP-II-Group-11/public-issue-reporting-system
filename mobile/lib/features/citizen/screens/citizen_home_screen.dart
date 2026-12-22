import 'package:material_ui/material_ui.dart';
import 'package:public_issue_reporting/core/network/api_exception.dart';
import 'package:public_issue_reporting/features/auth/services/auth_service.dart';
import 'package:go_router/go_router.dart';

class CitizenHomeScreen extends StatefulWidget {
  const CitizenHomeScreen({super.key});

  @override
  State<CitizenHomeScreen> createState() {
    return CitizenHomeScreenState();
  }
}

class CitizenHomeScreenState extends State<CitizenHomeScreen> {
  Future<void> _logout() async {
    try {
      await AuthService.logout();
    } on ApiException {
      //logout
    }
    if (!mounted) return;
    context.go('/login');
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("Citizen")),
      body: Center(
        child: FilledButton(onPressed: _logout, child: Text("Log out")),
      ),
    );
  }
}
