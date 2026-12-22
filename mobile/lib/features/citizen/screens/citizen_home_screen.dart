import 'package:material_ui/material_ui.dart';
import 'package:public_issue_reporting/features/auth/services/auth_service.dart';

class CitizenHomeScreen extends StatelessWidget {
  const CitizenHomeScreen({super.key});

  Future<void> _logout() async {
    await AuthService.logout();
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
