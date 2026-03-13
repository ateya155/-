<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_FILES['image'])) {
    $title = $_POST['title'] ?? '';
    $description = $_POST['description'] ?? '';
    $category = $_POST['category'] ?? '';
    
    if (empty($title)) {
        $_SESSION['error'] = 'عنوان الصورة مطلوب';
        header('Location: admin.php?page=gallery');
        exit;
    }
    
    // Create uploads directory if not exists
    if (!is_dir('uploads')) {
        mkdir('uploads', 0755, true);
    }
    
    $file = $_FILES['image'];
    $file_name = time() . '_' . baseName($file['name']);
    $file_path = 'uploads/' . $file_name;
    
    // Validate file type
    $allowed_types = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!in_array($file['type'], $allowed_types)) {
        $_SESSION['error'] = 'نوع الملف غير مدعوم. يرجى استخدام JPG, PNG, GIF, أو WebP';
        header('Location: admin.php?page=gallery');
        exit;
    }
    
    // Move uploaded file
    if (move_uploaded_file($file['tmp_name'], $file_path)) {
        // Save to database
        $stmt = $pdo->prepare("INSERT INTO gallery_images (title, description, image_path, category) VALUES (?, ?, ?, ?)");
        $stmt->execute([$title, $description, $file_path, $category]);
        $_SESSION['success'] = 'تم رفع الصورة بنجاح!';
        header('Location: admin.php?page=gallery');
        exit;
    } else {
        $_SESSION['error'] = 'فشل رفع الصورة';
        header('Location: admin.php?page=gallery');
        exit;
    }
}
?>