Feature: Validation adactin hotel booking application

@adactin
Scenario: Login with valid credential
    Given navigate to adactin application
    When enter the username in username field
    And enter the password in password field
    Then click the Login button it navigate to search hotel

    When navigate to search hotel page in adactin application
    And select the loaction in location check box
    And select the no of rooms in rooms check box
    Then click the search button navigate to select hotel

    When navigate to hotel select page in adactin application
    And show me the text from hotel select page
    And select the hotel in hotels check box
    Then submit the continue button
    
    When navigate to details fill page
    And enter the first name in First name field
    And enter the first lastname in Last name field 
    And enter the Address in Address field
    And enter the sixteen digit card in card number field
    And select the card type in Card type field
    And enter the card expiry date of month
    And enter the card expiry date of year
    And enter the card cvv number in CVV field
    Then click the book now button