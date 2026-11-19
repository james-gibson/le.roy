# features/roundel.feature
# Source: le.roy/src/roy.mjs — SEEDS, COLLECTIONS, ISOTOPES, GRAFTS, MENDEL,
#         bomFor, assertAcyclic, assertGraft, assertModel, mendelGaps.
# The reference implementation is this repository: npm run check executes it.
#
# A roundel is a disc that turns: a surface shown to the mesh that rotates so no
# single reading pins it, and announces itself so a misread cannot hide quietly.
# le.roy introduces this isotope and proposes it for isotope/features/.
#
# 42i-marker: +42
@isotope @rotation @broadcast
Feature: A surface is rotated, announced and refused
  As someone observing a family of seeds
  I want each seed's rotation and broadcast stated as data
  So that a claim about a surface can fail a build rather than a reader

  Scenario: a collection is evaluated, not listed
    Given a collection with a predicate
    When the members are asked for
    Then every member satisfies the predicate
    And a seed that does not satisfy it is not a member

  Scenario: a collection that matches nothing is refused
    Given a collection whose predicate matches no seed
    When the collection is not declared empty
    Then the build stops

  Scenario: a lineage cycle is refused
    Given three seeds that are each cut from the next
    When the lineage is walked
    Then the build stops

  Scenario: an unknown parent is refused
    Given a seed cut from a name that is not in the model
    When the model is loaded
    Then the build stops

  Scenario: a graft without a claim is refused
    Given a seed cut from outside the family
    When the graft names no claim
    Then the build stops

  Scenario: a bill of materials has all three axes
    Given a seed whose surface is observed
    When its bill of materials is built
    Then the distance layer is present
    And the rotation layer is present
    And the broadcast layer is present

  Scenario: a Mendel table accounts for every parent trait
    Given a parent with more traits than the crossing names
    When the table is checked
    Then every trait it omits is reported

  Scenario: an isotope names a carrier
    Given an isotope on the shelf
    When the model is loaded
    Then at least one seed carries it
