$(window).ready(function(){
    alert('It is working!!!');
});


$('#btn').click(function(){
    console.log($('#h1').text());
    $('#h1').text('ky eshte grupi');
    $('#h1').append('1930B');
});

$('#btn2').on('click', function(){
    console.log('Second button is clicked');
});
 
$('')