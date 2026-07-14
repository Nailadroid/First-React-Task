import "./About.css";


function About() {


const skills = [

"React",
"JavaScript",
"HTML & CSS",
"Bootstrap",
"Blazor",
"Git & GitHub"

];


const projects = [

"MediTrack Pro - Medicine Reminder Application",

"Headphones Website - Responsive E-commerce UI",

"Kissan Smart - Agriculture Assistance Platform"

];



return (

<section className="about-section">


<h1>
About Me
</h1>


<p className="about-text">

I am a BS Computer Science student at Air University.
I am interested in frontend development and building
creative solutions using modern technologies.

</p>



<div className="about-grid">


<div className="about-card">

<h2>
Education
</h2>

<p>
BS Computer Science
<br/>
Air University
</p>

</div>




<div className="about-card">

<h2>
Skills
</h2>


<ul>

{
skills.map((skill,index)=>(

<li key={index}>
{skill}
</li>

))
}

</ul>


</div>





<div className="about-card">

<h2>
Projects
</h2>


<ul>

{
projects.map((project,index)=>(

<li key={index}>
{project}
</li>

))
}


</ul>


</div>



</div>


</section>

);


}


export default About;