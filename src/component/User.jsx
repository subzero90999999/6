


export default function User({users}) {

  return (
    <div>
        {
            users?.map((user) => (
                <>
                <h2>{users.name}</h2>
                <p>{users.email}</p>
                <p>{users.number}</p>
                </>
            ))
        }
    </div>
  )
}
