Feature: Beyond the map, as hearsay

  What others keep beyond the map's edge, such as a Roman road, is told only when the reader looks
  beyond, as hearsay, by its name and kind as kept, and how far away. The one exception is a road whose
  keeper holds its line certain: where it ran through a place, Guide tells it there, as the record it is.
  Streets and roads here are invented.

  Background:
    Given an invented street called "Long Street" running east from "Short Row" to "Blind Alley"
    And the reader starts part way along Long Street

  Scenario: Looking beyond the map
    Given a road called "Invented Way to Nowhere?" is kept 2 km west of the reader, beyond the map
    When the reader types "look beyond"
    Then it says, as hearsay, "beyond what the map shows, “Invented Way to Nowhere?”, a road, 2 km to the west."

  Scenario: Nothing kept near enough
    Given a road called "Invented Way to Nowhere?" is kept 20 km west of the reader, beyond the map
    When the reader types "look beyond"
    Then it says "Beyond the map there may be more. I could not say what."

  Scenario Outline: Coming onto the line of an old road
    Given an old road called "Inventa to Nowhere?" is kept along Long Street, its line <certainty>
    When the reader takes the tour from part way along Long Street
    Then it <says> "“Inventa to Nowhere?”"

    Examples:
      | certainty   | says         |
      | certain     | says         |
      | probable    | does not say |
      | conjectured | does not say |

  Scenario: An old road is told once while the reader walks along it
    Given an old road called "Inventa to Nowhere?" is kept along Long Street, its line certain
    When the reader takes the tour from part way along Long Street
    Then it says "A Roman road is recorded here, “Inventa to Nowhere?”, its line held certain to within 30 metres."
    When the reader types "east"
    Then it does not say "“Inventa to Nowhere?”"

  Scenario: An old road underfoot is not beyond the map
    Given an old road called "Inventa to Nowhere?" is kept along Long Street, its line certain
    When the reader takes the tour from part way along Long Street
    And the reader types "look beyond"
    Then it says "Beyond the map there may be more. I could not say what."
