@extends('layouts.app')

@section('title', 'About - MUST Campus Tech Club')

@section('content')

<h1>About {{ $clubName }}</h1>

<h2>Our Mission</h2>

<p>{{ $mission }}</p>

<h2>Our Activities</h2>

<ul>
    @foreach($activities as $activity)
    <li>{{ $activity }}</li>
    @endforeach
</ul>

<h2>Our Vision</h2>

<p>
    To create a community where students learn,
    collaborate and develop innovative technology solutions.
</p>

@endsection