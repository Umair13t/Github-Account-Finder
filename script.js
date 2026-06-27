let usernameInput=document.querySelector("#usernameInput")
let searchbtn=document.querySelector("#searchBtn")
let name=document.querySelector(".name")
let username=document.querySelector(".username")
let bio=document.querySelector(".bio")
let gmail=document.querySelector(".gmail")
let follower=document.querySelector("#followersVal")
let following=document.querySelector("#followingVal")
let img=document.querySelector("#avatarImg")
let repo=document.querySelector("#reposVal")
let company=document.querySelector("#companyDisplay")
let repo_count=document.querySelector("#repoCountLabel")
searchbtn.addEventListener("click",()=>{
    let searchh= usernameInput.value
    console.log(searchh)
    console.log("Hello Perform Ho Gya")
       getdata()
})
const getdata=async()=>{
    let api=`https://api.github.com/users/${usernameInput.value}`
    try{
        const result = await fetch(api);
        const final = await result.json();
        // final.avatar_url
        console.log(final.name)
        let joined=document.querySelector("#joinedDate")
        // .innerHTML=final.created_at
        name.innerHTML=final.name
        username.innerHTML=final.login
        follower.innerHTML=final.followers
        following.innerHTML=final.following
        // joined.innerHTML=
        img.src=final.avatar_url
        bio.innerHTML=final.bio
        if(final.email==null){
            gmail.innerHTML="Gmail not Found"
        }
        else{
            gmail.innerHTML=final.email
        }
        if(final.company==null){
            company.innerHTML="Company not Initialized"
        }
        else{
            company.innerHTML=final.company
        }
        repo.innerHTML=final.public_repos
        repo_count.innerHTML=`${final.public_repos} public`
        let date=final.created_at
        let neu=new Date(date)
        let mon=["Jan","Feb","Mar","Apr","May","June","July","Aug","September","Oct","Nov","Dec"]
       let year=neu.getFullYear()
       let month=neu.getMonth()
    //    joined.innerHTML=year
        joined.innerHTML=`Joined ${mon[month]} ${year}`
    }
    catch (error) {
        console.log(error)
    }
}
getdata()
    document.body.addEventListener("load", getdata());

