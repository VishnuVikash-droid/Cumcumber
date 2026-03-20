Feature: Validation TestAutomation practice website

@TestAutomation
    Scenario: Login with valid credential
    Given navigate to TestAutomation practice website
    When enter the student username in username field
    And enter the student password in password field
    Then click the Login button