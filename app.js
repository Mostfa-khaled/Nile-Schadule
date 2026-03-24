// --- 1. THE DATA ---
const allCourses = [
    // ECE 252: Database Management Systems
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Abdullah Mohamed Ahmed Saad"}],"schedules":[{"bldgName":"UB1","dayDesc":"Monday","endTime":"4:29 PM","roomId":"301","startTime":"2:30 PM"}],"seatsLeft":3,"section":"01"},
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Abdullah Mohamed Ahmed Saad"}],"schedules":[{"bldgName":"UB1","dayDesc":"Monday","endTime":"10:29 AM","roomId":"306","startTime":"8:30 AM"}],"seatsLeft":6,"section":"02"},
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Tutorial","isOpen":true,"maximumSeats":31,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"3:29 PM","roomId":"263","startTime":"2:30 PM"}],"seatsLeft":2,"section":"01A"},
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"4:29 PM","roomId":"263","startTime":"3:30 PM"}],"seatsLeft":2,"section":"01B"},
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Sunday","endTime":"1:29 PM","roomId":"S44","startTime":"12:30 PM"}],"seatsLeft":5,"section":"02A"},
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Sunday","endTime":"2:29 PM","roomId":"S44","startTime":"1:30 PM"}],"seatsLeft":1,"section":"02B"},
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Lab","isOpen":true,"maximumSeats":21,"instructors":[{"fullName":"Martina Kamel Miekhiel"}],"schedules":[{"bldgName":"UB2","dayDesc":"Wednesday","endTime":"11:29 AM","roomId":"G17","startTime":"10:30 AM"}],"seatsLeft":1,"section":"01A"},
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Martina Kamel Miekhiel"}],"schedules":[{"bldgName":"UB2","dayDesc":"Wednesday","endTime":"10:29 AM","roomId":"G17","startTime":"9:30 AM"}],"seatsLeft":1,"section":"01B"},
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Martina Kamel Miekhiel"}],"schedules":[{"bldgName":"UB2","dayDesc":"Tuesday","endTime":"11:29 AM","roomId":"G29","startTime":"10:30 AM"}],"seatsLeft":2,"section":"01C"},
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Martina Kamel Miekhiel"}],"schedules":[{"bldgName":"UB2","dayDesc":"Wednesday","endTime":"1:29 PM","roomId":"G17","startTime":"12:30 PM"}],"seatsLeft":0,"section":"02A"},
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Martina Kamel Miekhiel"}],"schedules":[{"bldgName":"UB2","dayDesc":"Sunday","endTime":"3:29 PM","roomId":"G17","startTime":"2:30 PM"}],"seatsLeft":0,"section":"02B"},
    {"eventId":"ECE252","eventName":"Database Management Systems","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Martina Kamel Miekhiel"}],"schedules":[{"bldgName":"UB2","dayDesc":"Sunday","endTime":"4:29 PM","roomId":"G17","startTime":"3:30 PM"}],"seatsLeft":6,"section":"02C"},

    // ECE 213: Electrical Circuits II
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Lobna Ahmed Said"}],"schedules":[{"bldgName":"UB1","dayDesc":"Tuesday","endTime":"10:29 AM","roomId":"142","startTime":"8:30 AM"}],"seatsLeft":1,"section":"01"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Lecture","isOpen":false,"maximumSeats":60,"instructors":[{"fullName":"Mohamed Mamdouh Saad"}],"schedules":[{"bldgName":"UB1","dayDesc":"Monday","endTime":"12:29 PM","roomId":"306","startTime":"10:30 AM"}],"seatsLeft":0,"section":"02"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Mohamed Mamdouh Saad"}],"schedules":[{"bldgName":"UB1","dayDesc":"Monday","endTime":"2:29 PM","roomId":"306","startTime":"12:30 PM"}],"seatsLeft":35,"section":"03"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Rokaia Waleed Sabry"}],"schedules":[{"bldgName":"UB2","dayDesc":"Thursday","endTime":"1:29 PM","roomId":"S41","startTime":"12:30 PM"}],"seatsLeft":1,"section":"01A"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Tutorial","isOpen":false,"maximumSeats":30,"instructors":[{"fullName":"Rokaia Waleed Sabry"}],"schedules":[{"bldgName":"UB2","dayDesc":"Wednesday","endTime":"1:29 PM","roomId":"F46","startTime":"12:30 PM"}],"seatsLeft":0,"section":"01B"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Tutorial","isOpen":false,"maximumSeats":30,"instructors":[{"fullName":"Rokaia Waleed Sabry"}],"schedules":[{"bldgName":"UB2","dayDesc":"Wednesday","endTime":"2:29 PM","roomId":"F46","startTime":"1:30 PM"}],"seatsLeft":0,"section":"02A"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Rokaia Waleed Sabry"}],"schedules":[{"bldgName":"UB2","dayDesc":"Thursday","endTime":"2:29 PM","roomId":"S41","startTime":"1:30 PM"}],"seatsLeft":1,"section":"02B"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Rokaia Waleed Sabry"}],"schedules":[{"bldgName":"UB2","dayDesc":"Thursday","endTime":"11:29 AM","roomId":"S44","startTime":"10:30 AM"}],"seatsLeft":14,"section":"03A"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Rokaia Waleed Sabry"}],"schedules":[{"bldgName":"UB2","dayDesc":"Thursday","endTime":"12:29 PM","roomId":"S44","startTime":"11:30 AM"}],"seatsLeft":21,"section":"03B"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Lab","isOpen":false,"maximumSeats":21,"instructors":[{"fullName":"Yahia Ahmed Hatem"}],"schedules":[{"bldgName":"UB1","dayDesc":"Thursday","endTime":"9:29 AM","roomId":"28","startTime":"8:30 AM"}],"seatsLeft":0,"section":"01A"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Yahia Ahmed Hatem"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"3:29 PM","roomId":"28","startTime":"2:30 PM"}],"seatsLeft":0,"section":"01B"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Yahia Ahmed Hatem"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"9:29 AM","roomId":"28","startTime":"8:30 AM"}],"seatsLeft":2,"section":"01C"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Yahia Ahmed Hatem"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"4:29 PM","roomId":"28","startTime":"3:30 PM"}],"seatsLeft":0,"section":"02A"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Yahia Ahmed Hatem"}],"schedules":[{"bldgName":"UB1","dayDesc":"Sunday","endTime":"4:29 PM","roomId":"28","startTime":"3:30 PM"}],"seatsLeft":0,"section":"02B"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Yahia Ahmed Hatem"}],"schedules":[{"bldgName":"UB1","dayDesc":"Sunday","endTime":"1:29 PM","roomId":"28","startTime":"12:30 PM"}],"seatsLeft":1,"section":"02C"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Yahia Ahmed Hatem"}],"schedules":[{"bldgName":"UB1","dayDesc":"Sunday","endTime":"3:29 PM","roomId":"28","startTime":"2:30 PM"}],"seatsLeft":6,"section":"03A"},
    {"eventId":"ECE213","eventName":"Electrical Circuits II","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Yahia Ahmed Hatem"}],"schedules":[{"bldgName":"UB1","dayDesc":"Thursday","endTime":"10:29 AM","roomId":"28","startTime":"9:30 AM"}],"seatsLeft":10,"section":"03C"},

    // ECE 233: Fundamentals of Communications
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lecture","isOpen":false,"maximumSeats":60,"instructors":[{"fullName":"Yasmine Aly Fahmy"}],"schedules":[{"bldgName":"UB1","dayDesc":"Sunday","endTime":"2:29 PM","roomId":"301","startTime":"12:30 PM"}],"seatsLeft":0,"section":"01"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Yasmine Aly Fahmy"}],"schedules":[{"bldgName":"UB1","dayDesc":"Sunday","endTime":"4:29 PM","roomId":"301","startTime":"2:30 PM"}],"seatsLeft":23,"section":"02"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Yasmine Aly Fahmy"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"4:29 PM","roomId":"306","startTime":"2:30 PM"}],"seatsLeft":24,"section":"03"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Tutorial","isOpen":false,"maximumSeats":30,"instructors":[{"fullName":"Mariam Salah Kandil"}],"schedules":[{"bldgName":"UB2","dayDesc":"Monday","endTime":"1:29 PM","roomId":"F44","startTime":"12:30 PM"}],"seatsLeft":0,"section":"01A"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Tutorial","isOpen":false,"maximumSeats":30,"instructors":[{"fullName":"Mariam Salah Kandil"}],"schedules":[{"bldgName":"UB2","dayDesc":"Monday","endTime":"2:29 PM","roomId":"F45","startTime":"1:30 PM"}],"seatsLeft":0,"section":"01B"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Tutorial","isOpen":false,"maximumSeats":30,"instructors":[{"fullName":"Mariam Salah Kandil"}],"schedules":[{"bldgName":"UB2","dayDesc":"Tuesday","endTime":"1:29 PM","roomId":"F9","startTime":"12:30 PM"}],"seatsLeft":0,"section":"02A"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Mariam Salah Kandil"}],"schedules":[{"bldgName":"UB2","dayDesc":"Thursday","endTime":"9:29 AM","roomId":"F9","startTime":"8:30 AM"}],"seatsLeft":13,"section":"03A"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Mariam Salah Kandil"}],"schedules":[{"bldgName":"UB2","dayDesc":"Thursday","endTime":"12:29 PM","roomId":"F42","startTime":"11:30 AM"}],"seatsLeft":5,"section":"03B"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Mariam Salah Kandil"}],"schedules":[{"bldgName":"UB1","dayDesc":"Tuesday","endTime":"12:29 PM","roomId":"216-B","startTime":"11:30 AM"}],"seatsLeft":0,"section":"01A"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Samah Mohamed Mahmoud Ragab"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"5:29 PM","roomId":"01","startTime":"4:30 PM"}],"seatsLeft":0,"section":"01B"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Samah Mohamed Mahmoud Ragab"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"6:29 PM","roomId":"01","startTime":"5:30 PM"}],"seatsLeft":1,"section":"01C"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Samah Mohamed Mahmoud Ragab"}],"schedules":[{"bldgName":"UB2","dayDesc":"Saturday","endTime":"9:29 AM","roomId":"G18","startTime":"8:30 AM"}],"seatsLeft":17,"section":"02A"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Samah Mohamed Mahmoud Ragab"}],"schedules":[{"bldgName":"UB2","dayDesc":"Saturday","endTime":"10:29 AM","roomId":"G18","startTime":"9:30 AM"}],"seatsLeft":7,"section":"02B"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Samah Mohamed Mahmoud Ragab"}],"schedules":[{"bldgName":"UB1","dayDesc":"Monday","endTime":"5:29 PM","roomId":"01","startTime":"4:30 PM"}],"seatsLeft":0,"section":"02C"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Samah Mohamed Mahmoud Ragab"}],"schedules":[{"bldgName":"UB1","dayDesc":"Monday","endTime":"6:29 PM","roomId":"01","startTime":"5:30 PM"}],"seatsLeft":0,"section":"03A"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Samah Mohamed Mahmoud Ragab"}],"schedules":[{"bldgName":"UB2","dayDesc":"Saturday","endTime":"12:29 PM","roomId":"G29","startTime":"11:30 AM"}],"seatsLeft":12,"section":"03B"},
    {"eventId":"ECE233","eventName":"Fundamentals of Communications","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Samah Mohamed Mahmoud Ragab"}],"schedules":[{"bldgName":"UB1","dayDesc":"Saturday","endTime":"1:29 PM","roomId":"7","startTime":"12:30 PM"}],"seatsLeft":12,"section":"03C"},

    // MTH 216: Numerical Methods
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Lecture","isOpen":true,"maximumSeats":65,"instructors":[{"fullName":"Mohamed Abdou Kasem"}],"schedules":[{"bldgName":"UB1","dayDesc":"Tuesday","endTime":"10:29 AM","roomId":"9","startTime":"8:30 AM"}],"seatsLeft":1,"section":"01"},
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Lecture","isOpen":true,"maximumSeats":64,"instructors":[{"fullName":"Mohamed Abdou Kasem"}],"schedules":[{"bldgName":"UB1","dayDesc":"Monday","endTime":"12:29 PM","roomId":"9","startTime":"10:30 AM"}],"seatsLeft":2,"section":"02"},
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Mohamed Abdou Kasem"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"10:29 AM","roomId":"9","startTime":"8:30 AM"}],"seatsLeft":13,"section":"03"},
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Mohamed Elshafei Awad"}],"schedules":[{"bldgName":"UB1","dayDesc":"Sunday","endTime":"6:29 PM","roomId":"8","startTime":"4:30 PM"}],"seatsLeft":1,"section":"04"},
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Tutorial","isOpen":false,"maximumSeats":36,"instructors":[{"fullName":"Maryam Saied Mostafa"}],"schedules":[{"bldgName":"UB1","dayDesc":"Sunday","endTime":"12:29 PM","roomId":"232","startTime":"10:30 AM"}],"seatsLeft":0,"section":"01A"},
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Tutorial","isOpen":true,"maximumSeats":31,"instructors":[{"fullName":"Maryam Saied Mostafa"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"10:29 AM","roomId":"159","startTime":"8:30 AM"}],"seatsLeft":4,"section":"01B"},
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Tutorial","isOpen":false,"maximumSeats":34,"instructors":[{"fullName":"Maryam Saied Mostafa"}],"schedules":[{"bldgName":"UB1","dayDesc":"Sunday","endTime":"4:29 PM","roomId":"139","startTime":"2:30 PM"}],"seatsLeft":0,"section":"02A"},
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Maryam Saied Mostafa"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"3:29 PM","roomId":"132","startTime":"1:30 PM"}],"seatsLeft":2,"section":"02B"},
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Tutorial","isOpen":true,"maximumSeats":31,"instructors":[{"fullName":"Maryam Saied Mostafa"}],"schedules":[{"bldgName":"UB1","dayDesc":"Monday","endTime":"4:29 PM","roomId":"150","startTime":"2:30 PM"}],"seatsLeft":4,"section":"03A"},
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Rana Tarek Imarh"}],"schedules":[{"bldgName":"UB1","dayDesc":"Thursday","endTime":"4:29 PM","roomId":"233","startTime":"2:30 PM"}],"seatsLeft":9,"section":"03B"},
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Rana Tarek Imarh"}],"schedules":[{"bldgName":"UB2","dayDesc":"Thursday","endTime":"2:29 PM","roomId":"F38","startTime":"12:30 PM"}],"seatsLeft":1,"section":"04A"},
    {"eventId":"MTH216","eventName":"Numerical Methods","eventSubType":"Tutorial","isOpen":false,"maximumSeats":30,"instructors":[{"fullName":"Rana Tarek Imarh"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"10:29 AM","roomId":"230","startTime":"8:30 AM"}],"seatsLeft":0,"section":"04B"},

    // MTH 217: Discrete Mathematics
    {"eventId":"MTH217","eventName":"Discrete Mathematics","eventSubType":"Lecture","isOpen":false,"maximumSeats":67,"instructors":[{"fullName":"Ahmed Sayed Etman"}],"schedules":[{"bldgName":"UB1","dayDesc":"Monday","endTime":"10:29 AM","roomId":"9","startTime":"8:30 AM"}],"seatsLeft":0,"section":"01"},
    {"eventId":"MTH217","eventName":"Discrete Mathematics","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Ahmed Sayed Etman"}],"schedules":[{"bldgName":"UB1","dayDesc":"Monday","endTime":"2:29 PM","roomId":"9","startTime":"12:30 PM"}],"seatsLeft":10,"section":"02"},
    {"eventId":"MTH217","eventName":"Discrete Mathematics","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Ahmed Sayed Etman"}],"schedules":[{"bldgName":"UB1","dayDesc":"Monday","endTime":"4:29 PM","roomId":"9","startTime":"2:30 PM"}],"seatsLeft":12,"section":"03"},
    {"eventId":"MTH217","eventName":"Discrete Mathematics","eventSubType":"Tutorial","isOpen":false,"maximumSeats":36,"instructors":[{"fullName":"Habeba Elrahman Ashraf Mohamed"}],"schedules":[{"bldgName":"UB1","dayDesc":"Tuesday","endTime":"4:29 PM","roomId":"155","startTime":"2:30 PM"}],"seatsLeft":0,"section":"01A"},
    {"eventId":"MTH217","eventName":"Discrete Mathematics","eventSubType":"Tutorial","isOpen":false,"maximumSeats":31,"instructors":[{"fullName":"Habeba Elrahman Ashraf Mohamed"}],"schedules":[{"bldgName":"UB1","dayDesc":"Tuesday","endTime":"12:29 PM","roomId":"155","startTime":"10:30 AM"}],"seatsLeft":0,"section":"01B"},
    {"eventId":"MTH217","eventName":"Discrete Mathematics","eventSubType":"Tutorial","isOpen":false,"maximumSeats":30,"instructors":[{"fullName":"Habeba Elrahman Ashraf Mohamed"}],"schedules":[{"bldgName":"UB1","dayDesc":"Sunday","endTime":"12:29 PM","roomId":"139","startTime":"10:30 AM"}],"seatsLeft":0,"section":"02A"},
    {"eventId":"MTH217","eventName":"Discrete Mathematics","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Mohamed Gamal Rizk"}],"schedules":[{"bldgName":"UB1","dayDesc":"Sunday","endTime":"12:29 PM","roomId":"233","startTime":"10:30 AM"}],"seatsLeft":10,"section":"02B"},
    {"eventId":"MTH217","eventName":"Discrete Mathematics","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Mohamed Gamal Rizk"}],"schedules":[{"bldgName":"UB1","dayDesc":"Thursday","endTime":"12:29 PM","roomId":"233","startTime":"10:30 AM"}],"seatsLeft":4,"section":"03A"},
    {"eventId":"MTH217","eventName":"Discrete Mathematics","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Mohamed Gamal Rizk"}],"schedules":[{"bldgName":"UB1","dayDesc":"Thursday","endTime":"10:29 AM","roomId":"358","startTime":"8:30 AM"}],"seatsLeft":8,"section":"03B"},

    // ECE 241: Computer Systems Engineering
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Walaa Gouda Ali"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"10:29 AM","roomId":"306","startTime":"8:30 AM"}],"seatsLeft":11,"section":"01"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Walaa Gouda Ali"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"12:29 PM","roomId":"306","startTime":"10:30 AM"}],"seatsLeft":10,"section":"02"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lecture","isOpen":true,"maximumSeats":60,"instructors":[{"fullName":"Walaa Gouda Ali"}],"schedules":[{"bldgName":"UB1","dayDesc":"Wednesday","endTime":"2:29 PM","roomId":"306","startTime":"12:30 PM"}],"seatsLeft":10,"section":"03"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Thursday","endTime":"11:29 AM","roomId":"F43","startTime":"10:30 AM"}],"seatsLeft":6,"section":"01A"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Sunday","endTime":"11:29 AM","roomId":"F46","startTime":"10:30 AM"}],"seatsLeft":5,"section":"01B"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Tuesday","endTime":"11:29 AM","roomId":"F44","startTime":"10:30 AM"}],"seatsLeft":3,"section":"02A"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Tuesday","endTime":"12:29 PM","roomId":"F44","startTime":"11:30 AM"}],"seatsLeft":7,"section":"02B"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Tutorial","isOpen":false,"maximumSeats":31,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Sunday","endTime":"12:29 PM","roomId":"F46","startTime":"11:30 AM"}],"seatsLeft":0,"section":"03A"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Tutorial","isOpen":true,"maximumSeats":30,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Sunday","endTime":"10:29 AM","roomId":"F46","startTime":"9:30 AM"}],"seatsLeft":11,"section":"03B"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Thursday","endTime":"9:29 AM","roomId":"G29","startTime":"8:30 AM"}],"seatsLeft":0,"section":"01A"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Thursday","endTime":"10:29 AM","roomId":"G29","startTime":"9:30 AM"}],"seatsLeft":0,"section":"01B"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB1","dayDesc":"Thursday","endTime":"6:29 PM","roomId":"110","startTime":"5:30 PM"}],"seatsLeft":12,"section":"01C"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Sunday","endTime":"5:29 PM","roomId":"G18","startTime":"4:30 PM"}],"seatsLeft":0,"section":"02A"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lab","isOpen":false,"maximumSeats":20,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Sunday","endTime":"6:29 PM","roomId":"G18","startTime":"5:30 PM"}],"seatsLeft":0,"section":"02B"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Tuesday","endTime":"3:29 PM","roomId":"F48","startTime":"2:30 PM"}],"seatsLeft":10,"section":"02C"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lab","isOpen":true,"maximumSeats":21,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Thursday","endTime":"1:29 PM","roomId":"G29","startTime":"12:30 PM"}],"seatsLeft":1,"section":"03A"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB1","dayDesc":"Thursday","endTime":"5:29 PM","roomId":"053","startTime":"4:30 PM"}],"seatsLeft":2,"section":"03B"},
    {"eventId":"ECE241","eventName":"Computer Systems Engineering","eventSubType":"Lab","isOpen":true,"maximumSeats":20,"instructors":[{"fullName":"Salma Alaa Ibrahim Mostafa"}],"schedules":[{"bldgName":"UB2","dayDesc":"Tuesday","endTime":"1:29 PM","roomId":"F48","startTime":"12:30 PM"}],"seatsLeft":8,"section":"03C"}
];


// --- 2. LOCAL STORAGE & DYNAMIC VARIABLE ---
const savedScheduleData = localStorage.getItem('nileSchedule');
let myPresetSchedule = savedScheduleData ? JSON.parse(savedScheduleData) : [];

function parseTime(timeStr) {
    if (!timeStr) return 0;
    const [time, period] = timeStr.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;
    return hours * 60 + minutes;
}

function checkIfRegistered(course) {
    if (!course.schedules || course.schedules.length === 0) return false;
    const cSched = course.schedules[0];
    return myPresetSchedule.some(myCourse => {
        const mSched = myCourse.schedules[0];
        return myCourse.eventId === course.eventId &&
               myCourse.type === course.eventSubType &&
               mSched.dayDesc === cSched.dayDesc &&
               mSched.startTime === cSched.startTime;
    });
}

function checkConflict(course) {
    if (!course.schedules || course.schedules.length === 0) return false;
    const cSched = course.schedules[0];
    const cStart = parseTime(cSched.startTime);
    const cEnd = parseTime(cSched.endTime);
    const cDay = cSched.dayDesc;

    for (let myCourse of myPresetSchedule) {
        if (!myCourse.schedules || myCourse.schedules.length === 0) continue;
        const mSched = myCourse.schedules[0];
        
        if (mSched.dayDesc === cDay) {
            const mStart = parseTime(mSched.startTime);
            const mEnd = parseTime(mSched.endTime);
            if (Math.max(cStart, mStart) < Math.min(cEnd, mEnd)) {
                return true; 
            }
        }
    }
    return false;
}

// --- 3. DOM ELEMENTS ---
const tabSearch = document.getElementById('tabSearch');
const tabSchedule = document.getElementById('tabSchedule');
const searchView = document.getElementById('searchView');
const scheduleView = document.getElementById('scheduleView');

const searchInput = document.getElementById('searchInput');
const dayFilter = document.getElementById('dayFilter');
const typeFilter = document.getElementById('typeFilter');
const statusFilter = document.getElementById('statusFilter');
const analyzeToggle = document.getElementById('analyzeToggle');

const courseTable = document.getElementById('courseTable');
const tableBody = document.getElementById('tableBody');
const emptyState = document.getElementById('emptyState');
const myScheduleBody = document.getElementById('myScheduleBody');

const courseModal = document.getElementById('courseModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalCourseTitle = document.getElementById('modalCourseTitle');
const modalCourseCode = document.getElementById('modalCourseCode');
const modalCourseDetails = document.getElementById('modalCourseDetails');

const uploadPhotoBtn = document.getElementById('uploadPhotoBtn');
const clearScheduleBtn = document.getElementById('clearScheduleBtn');
const photoInput = document.getElementById('photoInput');
const uploadStatus = document.getElementById('uploadStatus');


// --- 4. TABS LOGIC ---
tabSearch.addEventListener('click', () => {
    tabSearch.classList.add('active');
    tabSchedule.classList.remove('active');
    searchView.classList.remove('hidden');
    scheduleView.classList.add('hidden');
});

tabSchedule.addEventListener('click', () => {
    tabSchedule.classList.add('active');
    tabSearch.classList.remove('active');
    scheduleView.classList.remove('hidden');
    searchView.classList.add('hidden');
    renderMyScheduleView(); 
});


// --- 5. UPLOAD & CLEAR LOGIC (CALLING VERCEL BACKEND) ---
uploadPhotoBtn.addEventListener('click', () => { 
    photoInput.click(); 
});

clearScheduleBtn.addEventListener('click', () => {
    if (confirm("Are you sure you want to clear your saved schedule?")) {
        myPresetSchedule = []; 
        localStorage.removeItem('nileSchedule'); 
        renderMyScheduleView(); 
        applyFilters(); 
        uploadStatus.textContent = "Schedule cleared successfully.";
        uploadStatus.style.color = "#86868b";
    }
});

photoInput.addEventListener('change', async (e) => {
    if (e.target.files.length === 0) return;
    
    const file = e.target.files[0];
    
    uploadStatus.textContent = `Analyzing "${file.name}" with AI... This usually takes 5-10 seconds.`;
    uploadStatus.style.color = "#007aff";

    try {
        const base64File = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result.split(',')[1]);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });

        // Call the secure Vercel backend we are creating
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                base64File: base64File, 
                mimeType: file.type 
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Server error occurred.');
        }

        const newSchedule = await response.json();

        if (Array.isArray(newSchedule) && newSchedule.length > 0) {
            myPresetSchedule = newSchedule;
            
            localStorage.setItem('nileSchedule', JSON.stringify(myPresetSchedule));
            
            renderMyScheduleView();
            applyFilters(); 
            uploadStatus.textContent = `Success! Saved ${newSchedule.length} courses to your device.`;
            uploadStatus.style.color = "#34c759";
        } else {
            throw new Error("AI returned empty data.");
        }

    } catch (error) {
        console.error(error);
        uploadStatus.textContent = `Error: ${error.message}`;
        uploadStatus.style.color = "#c93429";
    }
});


// --- 6. RENDER LOGIC ---
function getCourseDescription(courseId) {
    const descriptions = {
        "ECE252": "Database management systems.", "ECE213": "Electrical circuits II.", "ECE233": "Fundamentals of Communications.",
        "MTH216": "Numerical Methods.", "MTH217": "Discrete Mathematics.", "ECE241": "Computer Systems Engineering."
    };
    return descriptions[courseId] || "Detailed description not available.";
}

function openModal(course) {
    const cleanEventName = course.eventName ? course.eventName.replace('\r', '') : 'Unknown';
    const description = getCourseDescription(course.eventId);
    const instructor = course.instructors && course.instructors.length > 0 ? course.instructors[0].fullName : 'TBA';
    const schedule = course.schedules && course.schedules.length > 0 ? course.schedules[0] : null;
    const timingInfo = schedule ? `${schedule.dayDesc}, ${schedule.startTime} to ${schedule.endTime}` : 'TBA';

    modalCourseTitle.textContent = cleanEventName;
    modalCourseCode.textContent = `${course.eventId} - Section ${course.section || 'N/A'}`;
    
    modalCourseDetails.innerHTML = `
        <p><strong>Description:</strong> ${description}</p>
        <p><strong>Instructor:</strong> ${instructor}</p>
        <p><strong>Type:</strong> ${course.eventSubType || course.type}</p>
        <p><strong>Timing:</strong> ${timingInfo}</p>
    `;
    courseModal.classList.remove('hidden');
}

closeModalBtn.addEventListener('click', () => { courseModal.classList.add('hidden'); });
window.addEventListener('click', (event) => { if (event.target === courseModal) courseModal.classList.add('hidden'); });

function renderTable(data) {
    tableBody.innerHTML = ''; 
    if (data.length === 0) {
        courseTable.classList.add('hidden');
        emptyState.classList.remove('hidden');
        emptyState.textContent = 'No courses found matching your search or filters.';
        return;
    }
    courseTable.classList.remove('hidden');
    emptyState.classList.add('hidden');

    data.forEach(course => {
        const instructor = course.instructors && course.instructors.length > 0 ? course.instructors[0].fullName : 'TBA';
        const schedule = course.schedules && course.schedules.length > 0 ? course.schedules[0] : null;
        const cleanEventName = course.eventName ? course.eventName.replace('\r', '') : 'Unknown';
        const timingInfo = schedule ? `${schedule.dayDesc}<br>${schedule.startTime} - ${schedule.endTime}` : 'TBA';
        const locationInfo = schedule ? `${schedule.bldgName} - Room ${schedule.roomId}` : 'TBA';
        const statusClass = course.isOpen ? 'status-open' : 'status-closed';
        const statusText = course.isOpen ? 'Open' : 'Closed';

        const isRegistered = checkIfRegistered(course);
        let recommendationHtml = '';

        if (isRegistered) {
            recommendationHtml = `<span class="badge registered-badge">In Schedule</span>`;
        } else if (analyzeToggle.checked) {
            const hasConflict = checkConflict(course);
            recommendationHtml = hasConflict ? `<span class="badge conflict-badge">Conflicts</span>` : `<span class="badge fits-badge">Fits Schedule</span>`;
        } else {
            recommendationHtml = `<span class="empty-rec">-</span>`;
        }

        const row = document.createElement('tr');
        row.className = 'clickable-row'; 
        row.innerHTML = `
            <td>${recommendationHtml}</td>
            <td><span class="badge ${statusClass}">${statusText}</span></td>
            <td><span class="course-code">${course.eventId}</span><span class="course-name">${cleanEventName}</span></td>
            <td>${course.eventSubType}</td>
            <td>${course.section}</td>
            <td>${instructor}</td>
            <td>${timingInfo}</td>
            <td>${locationInfo}</td>
        `;
        row.addEventListener('click', () => openModal(course));
        tableBody.appendChild(row);
    });
}

function renderMyScheduleView() {
    myScheduleBody.innerHTML = '';
    const daysOrder = { "Saturday": 1, "Sunday": 2, "Monday": 3, "Tuesday": 4, "Wednesday": 5, "Thursday": 6 };
    
    if (myPresetSchedule.length === 0) {
        myScheduleBody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: #86868b; padding: 30px;">No schedule saved yet. Upload one!</td></tr>`;
        return;
    }

    const sortedSchedule = [...myPresetSchedule].sort((a, b) => {
        const dayA = daysOrder[a.schedules[0].dayDesc] || 7;
        const dayB = daysOrder[b.schedules[0].dayDesc] || 7;
        if (dayA === dayB) return parseTime(a.schedules[0].startTime) - parseTime(b.schedules[0].startTime);
        return dayA - dayB;
    });

    sortedSchedule.forEach(preset => {
        const fullCourse = allCourses.find(c => 
            c.eventId === preset.eventId && c.eventSubType === preset.type &&
            c.schedules && c.schedules.length > 0 &&
            c.schedules[0].dayDesc === preset.schedules[0].dayDesc &&
            c.schedules[0].startTime === preset.schedules[0].startTime
        );

        const eventName = fullCourse ? fullCourse.eventName.replace('\r', '') : "Course Details Loading...";
        const instructor = fullCourse && fullCourse.instructors.length > 0 ? fullCourse.instructors[0].fullName : "TBA";
        const section = fullCourse ? fullCourse.section : "-";
        const locationInfo = fullCourse && fullCourse.schedules.length > 0 ? `${fullCourse.schedules[0].bldgName} - Room ${fullCourse.schedules[0].roomId}` : "TBA";
        
        const row = document.createElement('tr');
        row.className = 'clickable-row'; 
        row.innerHTML = `
            <td><span class="course-code">${preset.eventId}</span><span class="course-name">${eventName}</span></td>
            <td>${preset.type}</td>
            <td>${section}</td>
            <td>${instructor}</td>
            <td>${preset.schedules[0].dayDesc}<br>${preset.schedules[0].startTime} - ${preset.schedules[0].endTime || ''}</td>
            <td>${locationInfo}</td>
        `;
        row.addEventListener('click', () => openModal(fullCourse || preset));
        myScheduleBody.appendChild(row);
    });
}

function applyFilters() {
    const searchString = searchInput.value.toLowerCase().trim();
    const dayVal = dayFilter.value.toLowerCase();
    const typeVal = typeFilter.value.toLowerCase();
    const statusVal = statusFilter.value.toLowerCase();

    if (searchString === '' && dayVal === '' && typeVal === '' && statusVal === '') {
        renderTable([]);
        emptyState.textContent = 'Start typing or select a filter to reveal courses.';
        return;
    }

    const filteredCourses = allCourses.filter(course => {
        const instructor = course.instructors && course.instructors.length > 0 ? course.instructors[0].fullName.toLowerCase() : '';
        const schedule = course.schedules && course.schedules.length > 0 ? course.schedules[0] : null;
        const day = schedule ? schedule.dayDesc.toLowerCase() : '';
        const cleanEventName = course.eventName ? course.eventName.replace('\r', '').toLowerCase() : '';
        const type = course.eventSubType ? course.eventSubType.toLowerCase() : '';
        const courseCode = course.eventId ? course.eventId.toLowerCase() : '';
        const isOpenStr = course.isOpen ? 'open' : 'closed';

        const matchesSearch = (courseCode.includes(searchString) || cleanEventName.includes(searchString) || instructor.includes(searchString));
        const matchesDay = dayVal === '' || day === dayVal;
        const matchesType = typeVal === '' || type === typeVal;
        const matchesStatus = statusVal === '' || isOpenStr === statusVal;

        return matchesSearch && matchesDay && matchesType && matchesStatus;
    });

    renderTable(filteredCourses);
}

searchInput.addEventListener('input', applyFilters);
dayFilter.addEventListener('change', applyFilters);
typeFilter.addEventListener('change', applyFilters);
statusFilter.addEventListener('change', applyFilters);
analyzeToggle.addEventListener('change', applyFilters); 

document.addEventListener('DOMContentLoaded', () => { renderTable([]); });