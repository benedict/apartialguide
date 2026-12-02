Feature: Easy Read

  A reader who finds Guide's sentences hard can ask for Easy Read: one short sentence to a line,
  everyday words, a picture beside each, and the ways on as buttons. It says less than Guide,
  never more, and every name in it is the map's, as found. Streets here are invented.

  Background:
    Given an invented street called "Long Street" running east from "Short Row" to "Blind Alley"
    And a pub called "The Sextant" beside Long Street
    And the reader starts part way along Long Street

  Scenario: Asking for Easy Read tells the place in Easy Read
    When the reader types "easy read"
    Then it says "Easy Read on."
    And it says "You are on Long Street."
    And it says "There is a pub here. It is called The Sextant."
    And the page keeps Easy Read on

  Scenario: The ways on are buttons, each with its arrow
    When the reader types "easy read"
    Then it says "You can go:"
    And there is a button to go "east", its arrow pointing 90 degrees from north

  Scenario: Walking on in Easy Read
    When the reader types "easy read"
    And the reader types "e"
    Then the reader has moved east
    And it says "You are"
    And it does not say "You are standing"

  Scenario: Turning Easy Read off
    When the reader types "easy read"
    And the reader types "easy read off"
    Then it says "Easy Read off."
    And the page keeps Easy Read off
    When the reader types "look"
    Then it says "You are standing on Long Street"
