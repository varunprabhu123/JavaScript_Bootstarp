function calculate(x){
		a=document.getElementById("a_val").value;
		b=document.getElementById("b_val").value;
			if(x=='A'){var c=parseInt(a)+parseInt(b)}
			if(x=='S'){var c=parseInt(a)-parseInt(b)}
			if(x=='M'){var c=parseInt(a)*parseInt(b)}
			if(x=='D'){var c=parseInt(a)/parseInt(b)}	
			document.getElementById("c_val").value=c
			//c=Math.round(parseInt(c));
		 	c=c.toFixed(2)		
		document.getElementById("d_val").value=c
		}