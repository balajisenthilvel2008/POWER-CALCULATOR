<script>
    let current=number(document.getElementById('current');)
    let resistance=number(document.getElementById('resistance');)
    let power=document.getElementById('power');
    function calculate(){
        power.value=current*resistance
    };
</script>