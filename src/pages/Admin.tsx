function Admin(){

return(

<div className="p-6">

<h1 className="text-3xl font-bold">
Admin Panel
</h1>


<div className="grid grid-cols-3 gap-5 mt-6">


<div className="bg-white p-5 rounded shadow">
<h2>Total Users</h2>
<p className="text-3xl font-bold">
120
</p>
</div>


<div className="bg-white p-5 rounded shadow">
<h2>Active Users</h2>
<p className="text-3xl font-bold">
95
</p>
</div>


<div className="bg-white p-5 rounded shadow">
<h2>Status</h2>
<p className="text-3xl font-bold">
Online
</p>
</div>


</div>


</div>

)

}

export default Admin;