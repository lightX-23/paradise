#!/bin/bash
# Simple Interest Calculator
# Calculates simple interest from principal, annual rate, and time in years.

set -e

if ! command -v bc >/dev/null 2>&1; then
  echo "Error: bc is required. Install it and try again."
  exit 1
fi

read -r -p "Enter principal amount: " principal
read -r -p "Enter annual rate of interest (%): " rate
read -r -p "Enter time period (years): " time

# Validate that each input is a non-negative number.
number_re='^[0-9]+([.][0-9]+)?$'
if [[ ! $principal =~ $number_re || ! $rate =~ $number_re || ! $time =~ $number_re ]]; then
  echo "Error: please enter valid non-negative numbers."
  exit 1
fi

interest=$(echo "scale=2; ($principal * $rate * $time) / 100" | bc)
total=$(echo "scale=2; $principal + $interest" | bc)

echo "Simple Interest: $interest"
echo "Total Amount: $total"
