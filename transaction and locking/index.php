<?php
// This line should show up
echo "Hello, I am running!"; 
// This will cause an intentional error
$x = $y + 5; 
?>

<?php
// --- 1. Database Connection Setup (The missing part!) ---

$servername = "localhost"; 
$username = "root"; // Replace with your MySQL username
$password = ""; // Replace with your MySQL password
$dbname = "test";   // Replace with your database name

// Create connection object
$mysqli = new mysqli($servername, $username, $password, $dbname);

// Check connection
if ($mysqli->connect_error) {
    die("Connection failed: " . $mysqli->connect_error);
}

// --- 2. Transaction and Locking Logic ---

$product_id = 1;
$quantity_to_buy = 1;

// Disable auto-commit mode and start the transaction
$mysqli->autocommit(FALSE); 
$mysqli->begin_transaction();

$success = true; // Flag to track success

try {
    // 2.1. SELECT the row AND lock it! (FOR UPDATE)
    $sql_select = "SELECT stock_qty FROM products WHERE id = ? FOR UPDATE";
    $stmt = $mysqli->prepare($sql_select);
    $stmt->bind_param("i", $product_id);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows === 0) {
        throw new Exception("Product not found.");
    }
    
    $product = $result->fetch_assoc();
    $current_stock = $product['stock_qty'];
    $stmt->close();
    
    if ($current_stock < $quantity_to_buy) {
        throw new Exception("Insufficient stock.");
    }

    // Calculate new stock
    $new_stock = $current_stock - $quantity_to_buy;

    // 2.2. Perform the Update
    $sql_update = "UPDATE products SET stock_qty = ? WHERE id = ?";
    $stmt = $mysqli->prepare($sql_update);
    $stmt->bind_param("ii", $new_stock, $product_id);

    if (!$stmt->execute()) {
        throw new Exception("Update query failed.");
    }
    $stmt->close();

    // 2.3. Commit the transaction if all steps succeeded
    $mysqli->commit();
    echo "Success! Item purchased and stock updated to: " . $new_stock;

} catch (Exception $e) {
    // 2.4. Rollback on failure, release the lock, and report error
    $mysqli->rollback();
    echo "Transaction Failed: " . $e->getMessage();
    $success = false;
}

// 3. Close the connection and reset auto-commit
$mysqli->autocommit(TRUE); 
$mysqli->close();
?>



<?php
// Put these lines at the START of your PHP file
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

echo "Attempting to run...";
?>
<html>`
<body>
    <meta http-equiv="refresh" content="0.1">
</body>

</html>