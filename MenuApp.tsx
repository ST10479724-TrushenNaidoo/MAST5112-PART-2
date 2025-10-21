import React, { useState, useEffect } from "react";
/* 
TypeScript Interface
Defines the shape of a Menu Item object
*/

interface MenuItem {
  id: number;// unique ID for each menu item
  name: string;// name of the dish
  description: string;// short description of the dish
  course: string;// category: Starter, Main, Dessert
  price: number;// dish price
}

/* 
Main Functional Component
*/


const MenuApp: React.FC = () => {
    // State to store all menu items
  const [menu, setMenu] = useState<MenuItem[]>([]);
  // State for input form fields
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [course, setCourse] = useState("");
  const [price, setPrice] = useState<number | "">("");

  /* 
  useEffect (runs once)
  Loads stored menu data from localStorage 
  when the component first mounts
  */

  useEffect(() => {
    const storedMenu = localStorage.getItem("menu");
    if (storedMenu) setMenu(JSON.parse(storedMenu));
  }, []);
    /* 
  useEffect (runs whenever `menu` changes)
  Saves the updated menu to localStorage
  so data persists even after refresh
  */

  // Save menu to localStorage when menu changes
  useEffect(() => {
    localStorage.setItem("menu", JSON.stringify(menu));
  }, [menu]);
   /* 
  addMenuItem()
  Handles the form submission:
  Validates fields 
  Creates a new menu item object
  Updates menu state and resets inputs
  */

  const addMenuItem = (e: React.FormEvent) => {
    e.preventDefault();
    // Input validation
    if (!name || !description || !course || price === "") {
      alert("Please fill in all fields.");
      return;
    }
    // Create a new MenuItem object
    const newItem: MenuItem = {
      id: Date.now(), // simple unique ID
      name,
      description,
      course,
      price: Number(price),
    };

    // Add the new item to menu list
    setMenu([...menu, newItem]);
    // Reset input fields
    setName("");
    setDescription("");
    setCourse("");
    setPrice("");
  };
   /* 
  clearMenu()
  Removes all menu items from both
  the UI and localStorage
  */

  const clearMenu = () => {
    setMenu([]);// clear local state
    localStorage.removeItem("menu");// clear saved data
  };
  /* 
  JSX Return (UI Rendering)
  */

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1> Leftover Alchemist Menu</h1>
        <p>Turning last night’s meal into tonight’s magic</p>
      </header>

      <main style={styles.main}>
        <section style={styles.section}>
          <h2>Add Menu Item</h2>
          <form onSubmit={addMenuItem} style={styles.form}>
            <input
              type="text"
              placeholder="Dish Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={styles.input}
            />
            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              style={styles.textarea}
            />
            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              style={styles.input}
            >
              <option value="">--Select Course--</option>
              <option value="Starter">Starter</option>
              <option value="Main">Main</option>
              <option value="Dessert">Dessert</option>
            </select>
            <input
              type="number"
              placeholder="Price (R)"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              style={styles.input}
            />
            <button type="submit" style={styles.button}>Add Dish</button>
          </form>
        </section>

        <section style={styles.section}>
          <h2>Menu List ({menu.length} items)</h2>
          {menu.length === 0 ? (
            <p>No menu items added yet.</p>
          ) : (
            <div>
              {menu.map((item) => (
                <div key={item.id} style={styles.card}>
                  <h3>{item.name}</h3>
                  <p><strong>Course:</strong> {item.course}</p>
                  <p><strong>Description:</strong> {item.description}</p>
                  <p><strong>Price:</strong> R{item.price}</p>
                </div>
              ))}
            </div>
          )}
          {menu.length > 0 && (
            <button onClick={clearMenu} style={{ ...styles.button, background: "#FF4B4B" }}>
              Clear All Menu Items
            </button>
          )}
        </section>
      </main>
    </div>
  );
};

// Inline styles (for demo simplicity)
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#fafafa",
    color: "#333",
    minHeight: "100vh",
  },
  header: {
    backgroundColor: "#FF9F1C",
  }
}