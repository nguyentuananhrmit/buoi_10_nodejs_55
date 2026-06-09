

-- 1. Bảng users
CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    full_name VARCHAR(255),
    email VARCHAR(255),
    password VARCHAR(255)
);

-- 2. Bảng restaurants
CREATE TABLE restaurants (
    res_id INT PRIMARY KEY AUTO_INCREMENT,
    res_name VARCHAR(255),
    image VARCHAR(255),
    `desc` VARCHAR(255)
);

-- 3. Bảng food_types
CREATE TABLE food_types (
    type_id INT PRIMARY KEY AUTO_INCREMENT,
    type_name VARCHAR(255)
);

-- 4. Bảng foods
CREATE TABLE foods (
    food_id INT PRIMARY KEY AUTO_INCREMENT,
    food_name VARCHAR(255),
    image VARCHAR(255),
    price FLOAT,
    `desc` VARCHAR(255),
    type_id INT,

    FOREIGN KEY (type_id) REFERENCES food_types(type_id)
);

-- 5. Bảng sub_foods
CREATE TABLE sub_foods (
    sub_id INT PRIMARY KEY AUTO_INCREMENT,
    sub_name VARCHAR(255),
    sub_price FLOAT,
    food_id INT,

    FOREIGN KEY (food_id) REFERENCES foods(food_id)
);

-- 6. Bảng orders
CREATE TABLE orders (
    order_id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    food_id INT,
    amount INT,
    code VARCHAR(255),
    arr_sub_id VARCHAR(255),

    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (food_id) REFERENCES foods(food_id)
);

-- 7. Bảng like_res
CREATE TABLE like_res (
    user_id INT,
    res_id INT,
    date_like DATETIME,

    PRIMARY KEY (user_id, res_id),

    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (res_id) REFERENCES restaurants(res_id)
);

-- 8. Bảng rate_res
CREATE TABLE rate_res (
    user_id INT,
    res_id INT,
    amount INT,
    date_rate DATETIME,

    PRIMARY KEY (user_id, res_id),

    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (res_id) REFERENCES restaurants(res_id)
);








USE buoi_10;

-- =========================
-- 1. Insert users
-- =========================
INSERT INTO users (full_name, email, password) VALUES
('Nguyen Van A', 'user1@gmail.com', '123456'),
('Tran Thi B', 'user2@gmail.com', '123456'),
('Le Van C', 'user3@gmail.com', '123456'),
('Pham Thi D', 'user4@gmail.com', '123456'),
('Hoang Van E', 'user5@gmail.com', '123456');

-- =========================
-- 2. Insert restaurants
-- =========================
INSERT INTO restaurants (res_name, image, `desc`) VALUES
('Pizza House', 'pizza-house.jpg', 'Nha hang pizza ngon'),
('Burger King Food', 'burger-king.jpg', 'Nha hang burger va fast food'),
('Sushi World', 'sushi-world.jpg', 'Nha hang sushi Nhat Ban'),
('Pho Viet', 'pho-viet.jpg', 'Nha hang mon Viet'),
('Chicken Plus', 'chicken-plus.jpg', 'Ga ran va do an nhanh');

-- =========================
-- 3. Insert food_types
-- =========================
INSERT INTO food_types (type_name) VALUES
('Pizza'),
('Burger'),
('Sushi'),
('Vietnamese Food'),
('Fried Chicken');

-- =========================
-- 4. Insert foods
-- type_id phải tồn tại trong food_types
-- =========================
INSERT INTO foods (food_name, image, price, `desc`, type_id) VALUES
('Pizza Hai San', 'pizza-haisan.jpg', 120000, 'Pizza hai san pho mai', 1),
('Pizza Bo', 'pizza-bo.jpg', 110000, 'Pizza bo bam va pho mai', 1),
('Burger Bo', 'burger-bo.jpg', 85000, 'Burger bo sot dac biet', 2),
('Burger Ga', 'burger-ga.jpg', 75000, 'Burger ga chien gion', 2),
('Sushi Ca Hoi', 'sushi-cahoi.jpg', 150000, 'Sushi ca hoi tuoi', 3),
('Pho Bo', 'pho-bo.jpg', 60000, 'Pho bo truyen thong Viet Nam', 4),
('Ga Ran Cay', 'ga-ran-cay.jpg', 90000, 'Ga ran vi cay', 5),
('Com Ga', 'com-ga.jpg', 70000, 'Com ga chien mam', 4);

-- =========================
-- 5. Insert sub_foods
-- food_id phải tồn tại trong foods
-- =========================
INSERT INTO sub_foods (sub_name, sub_price, food_id) VALUES
('Them pho mai', 15000, 1),
('Them xuc xich', 20000, 1),
('Them sot BBQ', 10000, 2),
('Them khoai tay chien', 25000, 3),
('Them nuoc ngot', 15000, 3),
('Them rong bien', 10000, 5),
('Them bo vien', 20000, 6),
('Them trung op la', 12000, 8);

-- =========================
-- 6. Insert orders
-- user_id phải tồn tại trong users
-- food_id phải tồn tại trong foods
-- arr_sub_id lưu dạng chuỗi các sub_id
-- =========================
INSERT INTO orders (user_id, food_id, amount, code, arr_sub_id) VALUES
(1, 1, 2, 'ORDER001', '1,2'),
(1, 3, 1, 'ORDER002', '4,5'),
(2, 6, 2, 'ORDER003', '7'),
(3, 5, 1, 'ORDER004', '6'),
(4, 8, 3, 'ORDER005', '8'),
(5, 7, 2, 'ORDER006', NULL);

-- =========================
-- 7. Insert like_res
-- user_id + res_id là primary key kép
-- không được trùng cặp user_id + res_id
-- =========================
INSERT INTO like_res (user_id, res_id, date_like) VALUES
(1, 1, NOW()),
(1, 2, NOW()),
(1, 4, NOW()),
(2, 1, NOW()),
(2, 3, NOW()),
(3, 2, NOW()),
(3, 4, NOW()),
(4, 5, NOW()),
(5, 1, NOW()),
(5, 3, NOW());

-- =========================
-- 8. Insert rate_res
-- user_id + res_id là primary key kép
-- không được trùng cặp user_id + res_id
-- amount là điểm đánh giá
-- =========================
INSERT INTO rate_res (user_id, res_id, amount, date_rate) VALUES
(1, 1, 5, NOW()),
(1, 2, 4, NOW()),
(2, 1, 5, NOW()),
(2, 3, 3, NOW()),
(3, 2, 4, NOW()),
(3, 4, 5, NOW()),
(4, 5, 4, NOW()),
(5, 1, 3, NOW()),
(5, 3, 5, NOW());