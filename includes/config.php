<?php
$requested_language = $_GET['lang'] ?? 'de';
$lang = in_array($requested_language, ['de', 'en'], true) ? $requested_language : 'de';
function h(string $value): string { return htmlspecialchars($value, ENT_QUOTES, 'UTF-8'); }
