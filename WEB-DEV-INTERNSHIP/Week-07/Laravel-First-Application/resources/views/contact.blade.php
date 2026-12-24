@extends('layouts.app')

@section('title', 'Contact - MUST Campus Tech Club')

@section('content')
<div class="contact-section">

    <h1>Contact Us</h1>

    <p>Have a question or want to join our club? We would love to hear from you!</p>

    <h2>{{ $clubName }}</h2>

    <p><strong>Email:</strong> {{ $email }}</p>

    <p><strong>Location:</strong> {{ $location }}</p>

    <h3>Get Involved</h3>

    <p>Join our technology community, participate in workshops and build innovative projects with fellow students.</p>

</div>
@endsection