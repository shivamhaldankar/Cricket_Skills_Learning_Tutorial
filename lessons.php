<?php
header('Content-Type: application/json');
$lessons = [
    ["title" => "Get YOUR perfect BATTING GRIP & STANCE TODAY!!!","category" => "Batting","description" => "CoachCricXI -🏏Online Cricket Coaching","video_url" => "https://www.youtube.com/embed/9iAl2g2ZFS8","details" => "<ul><li><strong>Grip:</strong> Hold the bat lightly...</li><li><strong>Stance:</strong> Feet shoulder-width...</li></ul>"],
    ["title" => "Top 10 bowling drills for ALL BOWLERS!!!","category" => "Bowling","description" => "CoachCricXI 🏏“ All-round Bowling Drills","video_url" => "https://www.youtube.com/embed/QAnshkJzT8o","details" => "<ul><li><strong>Drill variety:</strong> Accuracy, rhythm, wrist work...</li></ul>"],
    ["title" => "Basic Fielding Skills","category" => "Fielding","description" => "CoachCricXI 🏏“ Fielding Skills","video_url" => "https://www.youtube.com/embed/example","details" => "<ul><li>Proper catching stance</li><li>Throwing accuracy drills</li></ul>"],
    ["title" => "Cricket Rules","category" => "Rules","description" => "Important cricket rules in words","video_url" => "https://www.youtube.com/embed/example","details" => "<ul><li>LBW â€“ Leg Before Wicket rules</li><li>Number of overs per match</li><li>Fielding restrictions</li></ul>"]
];
echo json_encode($lessons);
?>