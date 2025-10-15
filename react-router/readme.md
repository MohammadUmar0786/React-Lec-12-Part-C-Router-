<!-- useParams in react-router -->
=> useParams helps us to select dynamic root.
=> Let understand this "dynamic root"

=> Suppose we want to display different cities data in our web page, so kya hum uska jo path h route ka wo hard code krke likhnge. Like:- /delhi, ./jaipur ...etc.
=> Yha iss problem ko solve krne k liye hume chaiye ki hum dynamic route kr skhe, means /city_name yhe wala page automatic khul jaaye.
=> Means, jese previous lec mein hum likh rhe the /zero,/hello,/hi .. etc
=> Hume har kisi k liye kudh se route btana padh rha tha baar baar ki yhe /... yhe likha ho toh yhe wala fhalana page open ho jaaye.
=> Mtlb hum jese phele hard code krke bta rhe the apna route mein path wo nhi krna h apn ko, apne ko dynamic chaiye bcoz maan lo bhaut saare product h toh sabka thodi na route set krne bethenge apne iss situation mein.
=> For example:- Swiggy pr check krein agar different restaurant k card pr click kenge toh wha bas ek id change ho rhi h link mein, baaki sab same h.
=> Mans, dynamic routing ka concept follow ho rha wha bhi.

<!-- Let understand it through pratically -->
=> Recently, we had made a project of github where we have 3 API calls, jisme se 1 API call thi username k basis pr data show krein.
=> So, wha same yhi dynamic routing ka concept follow ho rha h. Uss API link mein bas "userName" change ho rha h aur baaki poora link same h.
=> Same yhi toh hume krna h, let do it with same github API example:-

=> API Call link:- https://api.github.com/users/taylorotwells

=> Yha iss link mein "taylorotwells" yhe name dynamic apne change kr rhe h bas, means userinput krta h name aur apne ko data show ho jata h uss user ka.
=> Means, yha baaki poori API call ki link same rhegi bas yhe last username wala part change ho rha h.

<!-- STEPS -->
1. Pichle lec k jo apna jo code tha wo same as it is yha use kr lenge
2. Now, let's create one more component name as "Github.jsx"
   and in same way we will give path="/Github" and use element="<Github/> to route this page content too same as previous one:-
    
=> Github.jsx:-

    export default function Github(){

    return(
        <>
        <h1>Welcome to github page</h1>
        </>
    )
}

In App.jsx file:-

  =>  <Route path="/Github" element={<Github/>}></Route>

=> Now, hum chaate h ki /username likhe toh us user ka data show hone lge but in a dynamic routing way.
=> So, will use "useParams":-

  => just need to do somechnage in path:-

  path="/Github:name" => isme : ka mtlb h iske colon k baad jo bhi value likhnege wo dynamic hogi.

  => So, this is just a format to make routing dynamic.
  
=> Ab yhe user ki information milegi kha se ?
=> Yhe apne ko milegi apne Github.js mein.
=> Means, yhe Github.js me mein user ki information
display krwana chaata hun.  
=> Information mein jese mein user ka name, image, link yhe sab show krna chaata hun
=> Ab jo yhe "name" h apna route "path" mein jo de rhe h apne iska data mujhe show krna h toh yhe hume btana padega apne "Github.js" file mein ki kiska data show krna h.
=> Means, hume catch krna apdega yhe "name" github.js file mein btane k liye ki kis user ka data show krna h
=> So, yhi btane k liye ki kiska data fetch krna h uske liye apne pass aata h "useParams".

3. Will use "useParams" to to our file that hum uss "name" waale user ka data show kr skhe:-

  => import { useParams } from "react-router"
  export default function Github(){

    const data  = useParams();
    console.log(data);

    return(
        <>
        <h1>Welcome to github page</h1>
        {/*/* To display user data */}
        </>
    )
}

 => Phele import kr liya useParams ko
 => fhir just usko apne Gihtub fn component mein use kr liya call krke.
 => Ab uss value ko useParams ki helps se catch krke apne ek variable "data" me daal diya
 => Hence dynamic routing done.

 => Ab agar console krke agar apne check krein toh ek "object" show krega.
 => Iss object mein apni value pdi h "name" ki jo bhi name aap likhoge url mein broweser mein uski as:-

   {name: 'rahul'}

  => Iss obj ki value direct apne destructure krke ab use kr skte h:-

 <!--Now will do same work which done in gtihub project earlier -->

=> Ab apne user ki information nikal skte h apne whi fetch operation ko use krke ek async fn mein aur iss Github.jsx ke return mein apna div bna kr whi image, name, aur link show kr skte h as card jee apn ne apna github project bnaya tha earlier wese sae way mein.
=> Ab jese jese jo name apne dalange apne link mein brower pr uska data show krne lagega.

=> Hence, dynamic routing done with help of "useParams".

=> When had done our fetch operation and also that content display part in return statement, but there is an error showing on browser when we write our url with any random name, like:-
  http://localhost:5173/Github/rahul

  => It shwoing error as "Github.jsx:34 Uncaught TypeError: Cannot read properties of null (reading 'login')"

  => This error is showing bcoz initially apni profile state variable mein "null" value jaayegi aur apna useEffect toh last mein chalega, so ab null value h agar profile ki toh uske andar ki values kese access kr skhte h apne "profile.avatar_url" wgrh likh kr.
  => So, iss problem case ko solve krne k liye apne use krte h => Use "optional chaining" => ?
  => Will write:-
    
    {profile?.avatar_url}

    => Iska mtlb h agar profile wala exist krta h tb jaake avatal_url ko dundhna warna nhi.
    => Will use same format in all:-

        <img src={profile?.avatar_url}></img>
        <h1>{profile?.login}</h1>
        <a href={profile?.html_url}>Profile</a>

=> Hence, our problem is solved.

=> Just write:- http://localhost:5173/Github/name

=> Hence, ab hum dynamically jha pa rhe h url mein bas name change krte jaao aur data show hone lagega uss user ka.

<!-- H.W:- Can add button to display users data and also can imporove UI part>

 