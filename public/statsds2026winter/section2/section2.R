# Section 2 · R basics, for self-study
# Introduction to Statistics and Data Science · Group 5 · Winter 2026 · Yue Li
# Slides and files: https://yueli.dev/statsds2026winter/section2/
#
# Open this file in RStudio. Put the cursor on a line and press Ctrl + Enter
# (Cmd + Enter on a Mac) to run it. The output appears in the Console.
# Lines that start with # are comments: R skips them.
#
# 78.0 years is China's life expectancy at birth in 2024, and 73.5 the world's.
# The four medians are the median life expectancy of the World Bank's income
# groups in 2024, low to high. The GDP figures are GDP per person in 2024, in
# US dollars. All come from the World Bank's World Development Indicators.

# 6.1 · A name for a value ------------------------------------------
country <- "China"
life_exp <- 78.0
print(country)
print(life_exp)
class(life_exp)

# 6.2 · A vector keeps values in order ------------------------------
years <- c(2022, 2023, 2024)
years[1]
length(years)
years + 1

# 6.3 · A list holds named values -----------------------------------
record <- list(country = "China", life_exp = 78.0)
record$life_exp
record[["country"]]

# 6.4 · for repeats a step for each item ----------------------------
for (year in years) {
  print(paste("data for", year))
}

# 6.5 · if runs a step only when a condition is true ----------------
if (life_exp > 75) {
  print("above 75")
} else {
  print("75 or below")
}

# 6.6 · function packs steps you can reuse --------------------------
describe <- function(name, value) {
  paste0(name, ": ", value, " years")
}
describe("China", 78.0)
describe("World", 73.5)

# 6.7 · for, if and function together -------------------------------
count_above <- function(values, limit) {
  n <- 0
  for (v in values) {
    if (v > limit) {
      n <- n + 1
    }
  }
  n
}
medians <- c(63.8, 67.9, 74.5, 81.3)
count_above(medians, 70)
sum(medians > 70)

# 6.8 · A data frame is a table -------------------------------------
gdp <- data.frame(
  country = c("Nigeria", "India", "Brazil", "China", "Switzerland"),
  gdp_pc = c(1084, 2591, 10311, 13293, 107689)
)
gdp
mean(gdp$gdp_pc)
median(gdp$gdp_pc)
