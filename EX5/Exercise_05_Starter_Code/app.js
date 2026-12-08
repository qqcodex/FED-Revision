// FED CT Revision Exercise 5: Community Resource Viewer
// Complete the TODOs in this file. Do not edit mock-api.js.

const loadButton = document.querySelector("#load-button");
const message = document.querySelector("#message");
const resourceList = document.querySelector("#resource-list");

// TASK 1: Complete the asynchronous data request.
// Use await mockFetchResources() to obtain a response.
// If response.ok is false, throw a new Error("Request failed").
// Use await response.json() to get the resource array and return it.
async function getResources() {
  // TODO
  const response = await mockFetchResources();
  if (!response.ok) {
    throw new Error("Request failed");
  }
  const data = await response.json();
  return data;
}

// Prepared helper: show one resource card using DOM methods.
// Read this function to understand how a resource becomes visible HTML.
function createResourceCard(resource) {
  const card = document.createElement("article");
  card.classList.add("resource-card");

  const title = document.createElement("h2");
  title.textContent = resource.title;
  const category = document.createElement("p");
  category.textContent = `Category: ${resource.category}`;
  const level = document.createElement("p");
  level.textContent = `Level: ${resource.level}`;

  card.append(title, category, level);
  return card;
}

// TASK 2: Complete displayResources(resources).
// and append the card to resourceList.
function displayResources(resources) {
  // TODO
  // Clear resourceList using replaceChildren().
  resourceList.replaceChildren();
  // For each resource, create a card with createResourceCard(resource)
  resources.forEach((resource) => {
    const card = createResourceCard(resource);
    resourceList.appendChild(card);
  });
}

// TASK 3: Complete loadResources().
// In a try block, await getResources(), call displayResources(data),
// and set message.textContent to "3 resources loaded." (use data.length).
// In a catch block, set message.textContent to "Unable to load resources."
// Do not implement separate loading, success, empty and error CSS states.
async function loadResources() {
  // TODO
  try{
    const data = await getResources();
    displayResources(data);
    message.textContent = `${data.length} resources loaded.`
  }
  catch (error) {
    message.textContent = "Unable to load resources."
  }

}

// TASK 4: Add a click listener to loadButton that calls loadResources().
// TODO

loadButton.addEventListener("click", loadResources);