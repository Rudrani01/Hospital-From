import React, { useState } from 'react'

const Body = () => {

    const [name, setName] = useState("");
    const [gender, setGender] = useState("");
    const [phone, setPhone] = useState("");
    const [issue, setIssue] = useState("");

    const [showCard, setShowCard] = useState(false);

    const handleSubmit = () => {
        setShowCard(true);
    }

    return (
        <div className='bg-amber-50'>
            <h1 className='flex items-center justify-center shadow-lg py-10 mt-0 p-2 font-semibold bg-amber-50'>
                Patient's Information
            </h1>

            <div className="flex items-center justify-center shadow-lg py-10 mt-8 bg-amber-50 mb-6">

                <div className="space-y-5 w-96 ">

                    {/* Name */}
                    <div className="flex flex-col bg-gray-100 p-3 shadow-md ">
                        <label>Name of the Patient:</label>
                        <input
                            type="text"
                            value={name}
                            className="border p-2 rounded mt-1"
                            onChange={(e) => setName(e.target.value)}
                            placeholder='Enter name'
                        />
                    </div>

                    {/* Gender */}
                    <div className="bg-gray-100 p-3 shadow-md">
                        <label className="block mb-2">Select Gender :</label>

                        <div className="flex gap-6">
                            <label className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Male"
                                    checked={gender === "Male"}
                                    onChange={(e) => setGender(e.target.value)}
                                    className="accent-purple-600"
                                />
                                Male
                            </label>

                            <label className="flex items-center gap-2">
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Female"
                                    checked={gender === "Female"}
                                    onChange={(e) => setGender(e.target.value)}
                                    className="accent-purple-600"
                                />
                                Female
                            </label>
                        </div>
                    </div>

                    {/* Phone */}
                    <div className="flex flex-col bg-gray-100 p-3 shadow-md">
                        <label>Phone number:</label>
                        <input
                            type="text"
                            value={phone}
                            placeholder="Enter phone number"
                            onChange={(e) => setPhone(e.target.value)}
                            className="border p-2 rounded mt-1"
                        />
                    </div>

                    {/* Health Issue */}
                    <div className="flex flex-col bg-gray-100 p-3 shadow-md">
                        <label>Health Issue:</label>
                        <textarea
                            value={issue}
                            onChange={(e) => setIssue(e.target.value)}
                            placeholder="Describe health issue"
                            className="border p-2 rounded mt-1 h-32 resize-none"
                        />
                    </div>

                </div>

            </div>

            <button className="block mt-5 mx-auto bg-purple-400 px-6 py-2 m-2 rounded-full shadow-md hover:bg-gray-400"
                onClick={handleSubmit}
            >
                Submit
            </button>

            <div>
                {/* Cards showing data */}
                {showCard && (
                    <div className="flex justify-center mt-10">
                        <div className='bg-white shadow-lg p-5 w-96 rounded-lg border-2 mb-4'>
                            <h2 className='text-lg font-bold mb-3 text-center'>Patient Card</h2>

                            <p><b>Name: </b>{name}</p>
                            <p><b>Gender: </b>{gender}</p>
                            <p><b>Phone: </b>{phone}</p>
                            <p><b>Health Issue: </b>{issue}</p>
                        </div>

                    </div>
                )

                }


            </div>


        </div>

    )
}

export default Body
