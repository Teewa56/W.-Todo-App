import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.css";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import InputGroup from "react-bootstrap/InputGroup";
import FormControl from "react-bootstrap/FormControl";
import ListGroup from "react-bootstrap/ListGroup";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      userInput: "",
      list: [],
      editingItem: null,
      editedValue: ""
    };
  }

  updateInput(value) {
    this.setState({
      userInput: value,
    });
  }

  addItem() {
    if (this.state.userInput.trim() !== "") {
      const userInput = {
        id: Math.random(),
        value: this.state.userInput,
      };

      const list = [...this.state.list];
      list.push(userInput);

      this.setState({
        list,
        userInput: "",
      });
    }
  }

  deleteItem(key) {
    const list = [...this.state.list];
    const updateList = list.filter((item) => item.id !== key);
    this.setState({
      list: updateList,
    });
  }

  editItem(index) {
    const item = this.state.list[index];
    this.setState({
      editingItem: index,
      editedValue: item.value,
    });
  }

  saveEditItem(index) {
    const updatedList = [...this.state.list];
    updatedList[index].value = this.state.editedValue;

    this.setState({
      list: updatedList,
      editingItem: null,
      editedValue: ""
    });
  }

  updateEditedValue(value) {
    this.setState({
      editedValue: value,
    });
  }

  handleKeyPress = (event) => {
    if (event.key === "Enter") {
      this.addItem();
    }
  };

  render() {
    return (
      <Container>
        <Row style={{ display: "flex", justifyContent: "center", alignItems: "center", fontSize: "3rem", color: "blue" }}>
          TO DO APP
          <hr />
          <Row>
            <Col md={{ span: 5, offset: 4 }}>
              <InputGroup className="mb-3">
                <FormControl
                  placeholder="Add item..."
                  size="lg"
                  value={this.state.userInput}
                  onChange={(item) => this.updateInput(item.target.value)}
                  onKeyPress={this.handleKeyPress}
                  aria-label="Add something"
                  aria-describedby="basic-addon2"
                />
                <InputGroup>
                  <Button variant="dark" className="mt-4" onClick={() => this.addItem()}>
                    Add task
                  </Button>
                </InputGroup>
              </InputGroup>
            </Col>
          </Row>
          <Row>
            <Col md={{ span: 5, offset: 4 }}>
              <ListGroup>
                {this.state.list.map((item, index) => {
                  return (
                    <div key={item.id}>
                      <ListGroup.Item
                        variant="dark"
                        action
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          margin: "10px 0",
                        }}
                      >
                        {this.state.editingItem === index ? (
                          <InputGroup>
                            <FormControl
                              value={this.state.editedValue}
                              onChange={(e) => this.updateEditedValue(e.target.value)}
                              aria-label="Edit task"
                            />
                            <Button variant="success" onClick={() => this.saveEditItem(index)}>
                              Save
                            </Button>
                          </InputGroup>
                        ) : (
                          <>
                            <span style={{ fontSize: "20px" }}>{item.value}</span>
                            <span>
                              <Button style={{ marginRight: "10px" }} variant="danger" onClick={() => this.deleteItem(item.id)}>
                                Delete
                              </Button>
                              <Button variant="info" onClick={() => this.editItem(index)}>
                                Edit
                              </Button>
                            </span>
                          </>
                        )}
                      </ListGroup.Item>
                    </div>
                  );
                })}
              </ListGroup>
            </Col>
          </Row>
        </Row>
      </Container>
    );
  }
}

export default App;
