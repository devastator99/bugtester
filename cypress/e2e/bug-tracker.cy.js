describe("Bug Tracker Form", () => {
  beforeEach(() => {
    cy.visit("http://localhost:3000/index.html");
  });

  it("should create a new bug", () => {
    cy.get("#title").type("Login button not working");
    cy.get("#description").type("The login button on the homepage is not responding to clicks");
    cy.get("#priority").select("high");
    cy.get("#createBugForm button[type='submit']").click();
    
    cy.get("#createMessage").should("contain", "Bug created with ID");
    cy.get("#title").should("have.value", "");
  });

  it("should display all bugs", () => {
    cy.get("button").contains("Refresh List").click();
    cy.get("#bugsList").should("not.be.empty");
  });

  it("should create and update a bug", () => {
    // Create a bug
    cy.get("#title").type("Test Bug");
    cy.get("#description").type("Testing update functionality");
    cy.get("#priority").select("medium");
    cy.get("#createBugForm button[type='submit']").click();
    
    cy.get("#createMessage").should("contain", "Bug created with ID");
    
    // Extract the bug ID from the message
    cy.get("#createMessage").then(($msg) => {
      const text = $msg.text();
      const bugId = text.match(/ID: (\d+)/)[1];
      
      // Update the bug
      cy.get("#updateId").type(bugId);
      cy.get("#updateStatus").select("resolved");
      cy.get("button").contains("Update Bug").click();
      
      cy.get("#updateMessage").should("contain", "Bug updated successfully");
    });
  });

  it("should create and delete a bug", () => {
    // Create a bug
    cy.get("#title").type("Bug to Delete");
    cy.get("#description").type("This bug will be deleted");
    cy.get("#priority").select("low");
    cy.get("#createBugForm button[type='submit']").click();
    
    cy.get("#createMessage").should("contain", "Bug created with ID");
    
    // Extract the bug ID and delete it
    cy.get("#createMessage").then(($msg) => {
      const text = $msg.text();
      const bugId = text.match(/ID: (\d+)/)[1];
      
      cy.get("#deleteId").type(bugId);
      cy.get("button").contains("Delete Bug").click();
      
      cy.get("#deleteMessage").should("contain", "Bug deleted successfully");
    });
  });

  it("should validate required fields", () => {
    // Try to submit without title
    cy.get("#createBugForm button[type='submit']").click();
    cy.get("#title").should("have.attr", "required");
  });

  it("should show error when updating non-existent bug", () => {
    cy.get("#updateId").type("99999");
    cy.get("#updateStatus").select("resolved");
    cy.get("button").contains("Update Bug").click();
    
    cy.get("#updateMessage").should("contain", "Bug not found");
  });

  it("should show error when deleting non-existent bug", () => {
    cy.get("#deleteId").type("99999");
    cy.get("button").contains("Delete Bug").click();
    
    cy.get("#deleteMessage").should("contain", "Bug not found");
  });
});
