<?php

namespace App\Http\Controllers;

class PageController extends Controller
{
    public function home()
    {
        $clubName = "MUST Campus Tech Club";
        $tagline = "Learn, Build and Innovate Together";

        return view('home', compact('clubName', 'tagline'));
    }

    public function about()
    {
        $clubName = "MUST Campus Tech Club";
        $mission = "To help students learn programming, develop technical skills and build real-world projects.";

        $activities = [
            "Web Development",
            "Programming Workshops",
            "Team Projects",
            "Tech Events"
        ];

        return view('about', compact('clubName', 'mission', 'activities'));
    }

    public function contact()
    {
        $clubName = "MUST Campus Tech Club";
        $email = "musttechclub@example.com";
        $location = "MUST Campus, AJK";

        return view('contact', compact('clubName', 'email', 'location'));
    }
}
