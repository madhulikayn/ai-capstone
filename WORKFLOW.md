# AI Development Workflow Comparison

For this exercise, I implemented the same settings form feature using two different prompting approaches.

## Round 1 – Vague Prompt

I used a single prompt: "Create a settings form for my project."

The AI generated a working implementation and created the required files without additional guidance. The application ran successfully, validation worked for required fields, temperature range, and maximum output tokens, keyboard navigation worked correctly, and saved settings persisted after refreshing the page.

However, because my prompt lacked detail, the AI made several assumptions about the project structure, field selection, and implementation. It also created an unexpected `data/settings.json` file for persistence, even though I had not requested it. I had to review the generated project carefully and remove this file before starting the second round so that both implementations remained independent.

## Round 2 – Precise Prompt

For the second implementation, I used a detailed specification describing the required fields, validation rules, accessibility requirements, expected behavior, edge cases, project constraints, and verification steps. I also instructed the AI to inspect the project, create a plan, implement the feature, write automated tests, and run those tests before considering the task complete.

The resulting implementation included structured validation, accessibility improvements, automated tests, and verification. The AI reported that all 8 automated tests passed successfully, giving much greater confidence in the implementation.

## Comparison

Although the vague implementation worked, it required more manual review because the AI filled in missing requirements with its own assumptions. The precise prompt reduced ambiguity, produced a more structured implementation, included automated tests, and required less verification effort after generation.

This exercise demonstrated that carefully specifying requirements, constraints, accessibility expectations, edge cases, and verification steps leads to more reliable AI-assisted software development than relying on a single vague prompt.