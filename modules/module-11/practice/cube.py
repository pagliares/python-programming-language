"""The volume of a cube. The result should be a whole number for a whole side."""

from math import *

def volume(side):
    """Return the volume of a cube with this side."""
    return pow(side, 3)

def diagonal(side):
    """Return the diagonal of a cube with this side."""
    return side * sqrt(3)
