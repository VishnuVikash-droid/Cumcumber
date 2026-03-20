Feature: Validating online shopping application

@Sauce
Scenario:login with valid details
    Given navigate to sauce demo application
    When enter the email in email field
    And enter the password in password field
    Then click the signin button

    When navigate to the home for select items
    And select the Grey jacket
    And add to cart the Grey jacket
    And select the Striped top
    Then add to cart the Striped top

    When navigate to the cart field
    And navigate to the checkbox field
    And click the checkbox button
    
    # And enter the your firstname in firstname field
    # And enter the your companyname in companyname field
    # And enter your address in address field
    # And enter your city in city field
    # And enter your state in state field
    # And enter your number in phone field
    # And enter your 

    