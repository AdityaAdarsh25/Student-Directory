-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3307
-- Generation Time: Dec 11, 2026 at 05:36 AM
-- Server version: 10.11.19-MariaDB
-- PHP Version: 8.5.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `college_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `students`
--

CREATE TABLE `students` (
  `id` int(10) UNSIGNED NOT NULL,
  `student_id` varchar(20) NOT NULL,
  `student_name` varchar(100) NOT NULL,
  `date_of_birth` date NOT NULL,
  `year_of_study` tinyint(3) UNSIGNED NOT NULL,
  `department` varchar(100) NOT NULL,
  `profile_picture` varchar(255) DEFAULT NULL,
  `deleted_at` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `students`
--

INSERT INTO `students` (`id`, `student_id`, `student_name`, `date_of_birth`, `year_of_study`, `department`, `profile_picture`, `deleted_at`) VALUES
(1, '100', 'Rishabh Singh', '2006-08-20', 3, 'Mechanical', '1796876724_adaf2a88f2617945cde9.jpg', NULL),
(2, '101', 'Rahul Sharma', '2004-05-12', 3, 'IT', '1796876922_a16888e3b88d2edeaec4.jpg', NULL),
(3, '102', 'Priya Singh', '2005-08-21', 2, 'CSE', NULL, NULL),
(4, '103', 'Aman Verma', '2003-11-15', 4, 'ECE', NULL, NULL),
(5, '104', 'Sneha Gupta', '2005-02-09', 2, 'IT', NULL, NULL),
(6, '105', 'Rohit Kumar', '2004-07-30', 3, 'CSE', NULL, NULL),
(7, '106', 'Neha Agarwal', '2003-12-18', 4, 'ME', NULL, NULL),
(8, '108', 'Jackie Chan', '2008-01-10', 1, 'Computer Science', NULL, '2026-12-10 08:03:47'),
(9, '109', 'Yashika Singh', '2007-03-16', 2, 'Information Technology', '1796896904_0c7e0f657da633594ecc.jpg', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `student_cred`
--

CREATE TABLE `student_cred` (
  `student_pk` int(10) UNSIGNED NOT NULL,
  `email` varchar(254) NOT NULL,
  `password_hash` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `student_cred`
--

INSERT INTO `student_cred` (`student_pk`, `email`, `password_hash`) VALUES
(1, 'rishabhsingh@gmail.com', '$2y$12$MBeKYXlEBdpIblTwn1g0Oe.h9ROzS0KK4M82aHYMw1Nc4RwzMjGj6'),
(2, 'rahul@gmail.com', '$2y$12$xbGM4B2IeMPGBadesAGZJum5HOWieKPJ/RPgsECJA1ymscaelZOlW');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `students`
--
ALTER TABLE `students`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `student_id` (`student_id`);

--
-- Indexes for table `student_cred`
--
ALTER TABLE `student_cred`
  ADD PRIMARY KEY (`student_pk`),
  ADD UNIQUE KEY `email` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `students`
--
ALTER TABLE `students`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `student_cred`
--
ALTER TABLE `student_cred`
  ADD CONSTRAINT `fk_cred_student` FOREIGN KEY (`student_pk`) REFERENCES `students` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
