<?php
require_once __DIR__ . '/vendor/autoload.php';

use Algolia\AlgoliaSearch\Api\SearchClient;

$host = 'localhost';
$dbname = 'movies_db'; 
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    
    $client = SearchClient::create(
        '6TBF0S31XF', 
        'f41361e6469cad02ed387d960b9241c1'
    );

    $stmt = $pdo->query("SELECT * FROM moviedb");
    $movies = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $records = [];
    foreach ($movies as $movie) {
        $movie['objectID'] = (string)$movie['id'];
        $movie['genres'] = !empty($movie['genre'])
            ? array_map('trim', explode(',', $movie['genre']))
            : [];
        $records[] = $movie;
    }

    $client->setSettings('movies', [
        'attributesForFaceting' => ['genres'],
    ]);

    $client->saveObjects('movies', $records);

    echo "Successfully synced " . count($records) . " movies to Algolia!";

} catch (Exception $e) {
    echo "Error: " . $e->getMessage();
}