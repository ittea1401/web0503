$(document).ready(function(){

    const myPic = ['iran1.jpg' , 'iran2.jpg', 'iran4.jpg' , 'iran3.jpg' , '1.gif']

    // for(picName of myPic)
    //     console.log(picName);



    
    // for(i in myPic)
    //     console.log(i , myPic[i]);
        
    // for(let i = 0 ; i < myPic.length ; i++)
    //     console.log(i , myPic[i]);
        

    function goNext(){
        let myIndex = $('.active').index()
        let myLast = $('#slider div').last().index()

        $('.active').hide().removeClass('active').next().fadeIn().addClass('active')
        if (myIndex == myLast){
            $('#slider div').first().fadeIn().addClass('active')
        }   
        changeBtn()     
    }

    function goPrev(){
        let myIndex = $('.active').index()

        $('.active').hide().removeClass('active').prev().fadeIn().addClass('active')
        if (myIndex == 0){
            $('#slider div').last().fadeIn().addClass('active')
        } 
        changeBtn()         
    }

    function changeBtn(){
        let myIndex = $('.active').index()
        $('#btn1 div').removeClass('activebtn').eq(myIndex).addClass('activebtn')
        $('#btn2 div').removeClass('activebtn').eq(myIndex).addClass('activebtn')
    }

    function createSlider(){
        for(let picName of myPic ){
            $('#slider').append(`<div><img src="./pic/${picName}" alt=""></div>`)
        }
        $('#slider div').first().addClass('active')
    }


    function createCircle(){
        let count = $('#slider div').length
        for(let i = 0 ; i < count ; i ++ ){
            $('#btn1').append('<div></div>')
        }
        $('#btn1 div').first().addClass('activebtn')
    }
    function createCircle2(){
        for(let i in myPic ){
            $('#btn2').append(`<div>${+i +1}</div>`)
        }
        $('#btn2 div').first().addClass('activebtn')
        $('#btn2 div').on('click',goToNumber)
    }

    function goToNumber(){
       let myIndex = $(this).index()
        $('.active').hide().removeClass('active')
        $('#slider div').eq(myIndex).fadeIn().addClass('active')
        changeBtn() 
    }
    
    
    createSlider()
    createCircle()
    createCircle2()
    
    
    $('#next').click(goNext)
    // setInterval(goNext, 1000)

    $('#prev').click(goPrev)
    
})


