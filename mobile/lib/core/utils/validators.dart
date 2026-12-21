class Validators {
  static String? email(String? value) {
    final email = value?.trim() ?? '';

    if (email.isEmpty) {
      return 'Please enter your email';
    }

    final emailRegex = RegExp(r'^[^\s@]+@[^\s@]+\.[^\s@]+$');

    if (!emailRegex.hasMatch(email)) {
      return 'Please enter valid email';
    } else {
      return null;
    }
  }

  static String? requiredField(String? value) {
    if (value == null || value.isEmpty) {
      return 'This field is required';
    }
    return null;
  }

  static String? password(String? value) {
    if (value == null || value.isEmpty) {
      return 'Please enter a password';
    } else if (value.length < 8) {
      return 'Password must be at least 8 characters';
    }

    return null;
  }

  static String? code(String? value) {
    final code = value?.trim() ?? '';
    if (code.isEmpty) {
      return 'Please enter the code';
    }
    if (code.length != 6) {
      return 'The code must be 6 digits';
    }
    return null;
  }
}
