<?php
include('smtp/PHPMailerAutoload.php');




$name = $_POST["name"];
$email = $_POST["email"];
$number = $_POST["phone"];
$Enquiry = $_POST["message"];


   $message = "Name: $name\n";
    $message .= "Number: $number\n";
    $message .= "Email: $email\n";
    $message .= "Enquiry: $Enquiry\n";
    



echo smtp_mailer('kirti@onewoodsurfaces.com','Website From mail Onewood',$message);
function smtp_mailer($to,$subject, $msg){
	$mail = new PHPMailer(); 
	$mail->IsSMTP(); 
	$mail->SMTPAuth = true; 
	$mail->SMTPSecure = 'tls'; 
	$mail->Host = "smtp.gmail.com";
	$mail->Port = 587; 
	$mail->IsHTML(true);
	$mail->CharSet = 'UTF-8';
	//$mail->SMTPDebug = 2; 
	$mail->Username = "jhanavrojlookout@gmail.com";
	$mail->Password = "aenwhountbvhanct";
	$mail->SetFrom("email");
	$mail->Subject = $subject;
	$mail->Body =$msg;
	$mail->AddAddress($to);
	$mail->SMTPOptions=array('ssl'=>array(
		'verify_peer'=>false,
		'verify_peer_name'=>false,
		'allow_self_signed'=>false
	));
	if(!$mail->Send()){
		echo $mail->ErrorInfo;
	}else{
        
		header("Location: thankyou.php ");
    exit();
	}
}
?>