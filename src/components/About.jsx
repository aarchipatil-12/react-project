export function Navbar() {
  return (
    <>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#8c919c",
          padding: "15px 30px",
          color: "white",
        }}
      >
        <h2> MyStore</h2>

        <ul
          style={{
            display: "flex",
            listStyle: "none",
            gap: "20px",
          }}
        >
          <li>Home</li>
          <li>Products</li>
          <li>About</li>
          <li>Contact</li>
        </ul>

        <button>Login</button>
      </nav>
    </>
  );
}

export function Products() {
  return (
    <>
      <div
        style={{
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1>Our Products</h1>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              backgroundColor: "#8c919c",
              padding: "15px",
              borderRadius: "10px",
              width: "250px",
            }}
          >
            <img
              src="data:image/jpeg;base64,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"
              alt="Phone"
            />
            <h2>Smartphone</h2>
            <p>₹15,999</p>
            <button>Add to Cart</button>
          </div>

          <div
            style={{
              backgroundColor: "#8c919c",
              padding: "15px",
              borderRadius: "10px",
              width: "250px",
            }}
          >
            <img
              src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxIQEBUQEBAVEBUQEBAQDxAQEBAWEBYQFRYWFhUWFRUYHiggGBolGxUVITEhJSktLi4uFx8zODUtNygtLisBCgoKDg0OGxAQGSslICItNSs3LS8xLS0rKystLS8tLS8tLS8tLS8uKysrKy0tNysrLS0tLS4tLS0tLSstLS0tLf/AABEIALoBDwMBIgACEQEDEQH/xAAcAAABBAMBAAAAAAAAAAAAAAAAAQIFBgMEBwj/xABPEAABAgMDBQkKCwYGAwEAAAABAAIDBBESITEFBkFRkQcTIlNhcXSB0RQWMjQ1cqGxs9JCUlRVYpKUorLB4RcjJDOCoyVDc6TC8ERj8YP/xAAaAQEAAwEBAQAAAAAAAAAAAAAAAQMEBQIG/8QALREAAgIBAwMBBwQDAAAAAAAAAAECAxEEITESE0EyBSJRYZGh8IGx0fEUceH/2gAMAwEAAhEDEQA/AO4oQhACEIQAobPLKzpLJ8zNMAL4MB74YcKtt0o2o0ipCmVVN1XyNOf6B/E1AcZg5GytOMbMuyi6sdjYoDpqZBDXi0OCwWW3EXC4J/ejlT5xP2uc7Fb82vEpbokt7JqkwtSqjgxu6eTnvehlT5xP2uc7EozPyp84n7XOdi6GAnAKezEd6ZzwZn5T+cT9rnexPbmdlP5wP2uc7F0NrU8NUdqJPemc9bmflP5f/upzsWQZoZS+X/7qb91dBATw1R2ojvSOfjNLKXy7/czfup4zSyj8uH2ma91X8BLRO3EnuyKB3p5R+XD7TNe6l71co/LR9omvdV+omuTtxHdkc6nc1MpuFGz4brImZuvoC0u8zKvzmftU52LphCYQp7USO9I5r3m5V+cz9qnOxJ3n5V+cz9qnOxdIITSE7MSO9M5x3oZV+cz9qnOxIc0Mq/OR+1TnYuikJpU9mJHfmc7OaOVfnI/apzsSHNHKvzmftM52LohTSnZiR/kTOcxpfLGS292tyiYggFjnwzHmHtc0uDaOY8WXCpF2xejsmTe/QIUYCgjQocUDUHtDqelcWz/8mzHmw/asXXc0/EJToct7JqotiovCNNM3KOWSqEIVZaCEIQAhCEAIQhACEIQAqpuq+Rp3o5/EFa1VN1TyNO9HPrCApmbPiUr0SW9k1SgCjc2fEZXokt7JikwFujwc+XLFATwEgCyNCkAAsgCGhZGtXnJIganhqVrVkDVBOBllFlZKKJnsrhvBh3n42jq1qyqqVjxFFV18KVmT/k3o0RrcT1aVHTGVYbcTs7VERor3m8m/asHc2mtOXF23sXUq0MI+p5ORZ7Qsk9tl9yaZlZh+C7np+izw5pjsDTkcKFVwy7Beb/OofSVkhvaMLvNNF6no62tkeYa2xPksbgmEKOlZ0toHGrTdXUpQhc22p1vDOrTcrVkwkJpCykJhCqLcGKiSiyEJpCkjBXM//Jsx5sP2sNdczV8QleiS3s2rkm6B5MmPNh+1hrrma3iMr0SW9m1Zb/UbNP6SUQhCpLwQhCAEIQgBCEIAQhCAFVd1PyNO9Hd6wrUqrupeRp3o7vWEBTs2R/AyvQ5X2TFKAKNzY8RlehyvsmqUC3LgwPljgFkaE1oWRoRgc0LK1qZUAVJAAFSThRQ8/lomrYNw0vpeebUFZVTO14iVXXwpWZEvMzkOFe9wHJp2KIjZ1MtWYbC4nCvYO1VeZjlwcSb2nDSB8b9Vp5FmTEe0sAN5ZF1tFKh/KDSnOuxX7MrjHM9zDPU2yi2nhfnkts5lGJF4JoBpDagdeta1kNvJWCYnGsuF51BRcZ0eL4MN3WLI+9RaKqUlhYSOeoTsfVOWPmyTiT7B+iwnKDDdgomJkmZN/AHIXmvoFFDzj4sF1mILJxGojWDpWqFNb2TNFVFMtoSyyyzUzvZFo2mPuBOvUVETM7vMewDwXBr2ea79QVqRp8vlomne7ETm4QafQSonL7nMjQg7HuaESDoJc809KNKLwzRXp8vD+f8AJf4MwCWit0Vrtop2hWDIsxbh0OLDTqOH57FQZebrHgwgf5cFpf5z+Efu2Fb80olrfDyMO0vXM11a7Tf5yedOnC5L4k4QmELM4LGQuIdQxEJpCyEJpUkFb3QR/hkx5sP2sNdbzX8RleiS3s2rku6F5MmPNh+1hrrWbHiMt0SX9m1ZrvUa6PSSaEIVJcCEIQAhCEAIQhACEIQAqtuo+Rp3oz/yVpVX3UPI870Z/wCSAp+bHiMr0OV9kxSoUVmr4hK9ElvZtUuAtq4MLW7HNCfUAVOAFTzJGhOiOa1pLyA0DhE4UUrdkPZZK7liedEdRtLDcGmt51mighFcXhtgtccCC4DXiHKZoyJVzCaWiL6Vx0hJDyc22HlxurddS9fQ1OFcOlI+bnqMybnyaT8kteQ573WmmocyjTyV184pVbzYdnwIZJOJpeeclZ3xmsHBArzj1lQmVJ+ORwHsHIIgB2mg9K89zqeG1+pTFTseJS2+g/KM3GhNJ3ktAxIoQBrNMFARs4Hn4WxaE7liZhu4bnsOIqSARrBwI5lIT+SmzMnDnIADIhZ++htuhuc0lriB8E1BwuWqNkIYUkt/J0q9PXWk7Et9smt3wPHwjtRlTKYmpWIKVdBsxQdTbTWO9DvQqoXkmgBJJoAAa1wpTWr3kXJAl4JZFAdEjgGM03hrBgw8grfymmper7YQw/JffCqjE0t8/wBmPNvJ1mVLoo/nlry08UPAB56k8xUJlpojTZiO/lwYbTFPIC4ho+kcFP5SyiXkshnDwnnwRynsVTyhMb67eIRoxh3yNEOkjFzvRQcwVCn1LqfLGmU5zc35+yNrI8Ykviu8KK4tbzm9xHIAadYXUMyoFIDonGPIb5jOD+K0ubZCkXR4rIcMEF9GQwfgw8S53Li4/wDxdplpVsKG2EwcGG0NbzDSeXSsntK1KtQ8v9jVXDNjl8BjgsRC2HhYnBcVF+DCQmkLIQmkL0Cs7ofkyZ82H7WGutZs+JS3RZf2bVyfdE8lzPmwvaw11jNrxKW6LL+zast3qNNHpJJCEKouBCEIAQhCAEIQgBCEIAVX3T/I870Z6tCq+6d5HneixEBT80vEJXosv+BqmGhQ+aHk+V6LA/AFNNC2Lgxvke0KEy+HvNgA0GA5dZU61a+UoNW2hi3HmVtVnbl1YM2qg51tIrMjLuhNNqgrfStVincp2blvRWl2myNZ/IaVFT75WDwovDP0yTsYLtqunrG3ucTsdTILKWWiMCq3N5Qc7T6VOT2cstg2RhuGsthtPVRpPpWlEkYExCdFlqscy98F192PBrfgCcTUA6iEjqV5R0qao1rLia+Q5627uaLwocaoaHfBi/BLdVcOsK05AO9yTmE3MiRWiuom1/yXPZZ5EaHTERYZHOHCiurYjmneaXb/AB3urgQIroTAeSsNxPI0r3ZeotfDkayjMdv9/QMl5PZAcZl4BivqYDHGjWM0xHHRcRfoBGk0WGdylaB4Zaw3uiEUfEP0Robq0c5qtTLk4RF3qhixCAXQ+XEB/wBFtbxgXFxNwaoqKWWqx3mYfxMI8Aec/T1Xc6rWolbPqZMdO5NSm8v84MsWZfHBbCpChM8OK7wRrJPwncixQmtoGsBEMEOFrw4jtD38mpv5rHFmHRKW6BrfAhsFITfeKzyMyGutG+l9/rK6NL8s211592JfM0ZEwQYrjZc4cImgLWY0ro0E8wUz3wsrRht0NLZNxPIufzGUnxGi3asH+XBbUPinW7SG/wDeRYoeT55/CEF1NDWggAaA0aAk3GcstnVqq7UcKJ1CXy3a1KQgzDX4bFyaUyjFgvsRWuY7U8EHqrirjkqfrQgqm3TRayjzNQs8YZaimEJzH2mh2sV7UFc1rGxz2sPBWd0XyXM+bC9rDXWM3PE5fo0D2bVyjdF8lzPmwvaw11jN3xOX6NA9m1ZbvUaKfSSCEIVRaCEIQAhCEAIQhACEIQAqxum+R53osT1Kzqs7pnked6LF9SAp2Z/k+V6LA/AFNAKHzO8nyvRYH4AppoWtcGRrce1RWU8rhvAZpF55Fs5ZilkEkaXNDuY/rQdaos1NElx+kf0USZj1Nri+lGXKuVrINDfrVKyhMF5JJqpDKTyoh15AOkj1r1BZM9Ud8mtElnkVAWzmpFd3U2GP8wPaa4XAubX+oNB5Cda6JkmSlWwazDmMDqhocbzroBeVXpnIsOXnBMSsRsWGRaLRXfId95LTfY+lo06K0S1OzT+BdC7MXleNiEybkmzPEP8ABhRA5ldIPCYdhB51d52ADMwrrn75XlvqfbOWtlWCLbY7cHUa6nLUj02trVLPh2obImmG4fVdwT6S0/0rDdqupJkdErpfocwy06zGeL6vcYkUkkWnOJdwqXkDQKgXKNdHAu2NAAH1RdtVx3Rc3ol01AaXNod8DRUhpJNachJB5CNRpTcnZOdFwaXcjQXOPIALz/3nXQ0+qh2+rJ1qtLOWIhDLnnkU9kbJJeN8eRDhNP8AMiUsV+iD4bvRqBWrAhta/e7G/PrRsBpqwEYb65vhX/5bTTWa3KYmoUQPDHHfpk3BgAsQBqsi4O+iMNOpJ62T2O1pdHFbm67L0CVNmWgmPE+FFjGg5LvCPNcmPzlyhEvbGEHUIcGFT74cfSprN7MQkB8fTeRp6ypyZgZNlhYixoLDpDorbWytV6hqVnfc1ThUl7z+ng5xFzmmIh3mdsTDa3Ew2NitOh0N7AKHnBBwKtOSoNgDhWgQC12FRyjQeRVnOPJ38WHwuHAe1phRm3sdicdYrp1K25syxiENPgMpa5ToaF2K5royuDkSrw5Z8cFvkW0hM82u0kj0FZSFlLUwhcyUsybOXPeTZVt0k0yXMc0Ef3oa6zm94nL9GgfgauS7p3kqY/8Aw9tDXW83/FJfo0D8DVmt5LquDfQhCqLQQhCAEIQgBCEIAQhCAFWt0vyPO9EjepWVVrdK8kTvRI34UBUczR/h8r0WB+AKcYFG5lyTzk2UdQUMpAIJc0XWBrKnYUk8ioAIOBDmkbaq9S2Kenc14ku2I0seKtcCCOT8iueZwZJfKvo7hMeTvcSlx5DqdTRpxC6kySf8X0tRM5LEVhhxYYe1wo5pI6jjcRoIwTqKL9OrV8zhc9BqLlATHqXUcqZgzTIhEACLDN7S6JDa6nxXAnEaxjyYKCn9zqfcatgtvxrGhdqtraTMNUJxlhogZqcc5rIrcWS0RzQbxbbSt3OfQkyBlWI97d8daoag2WtIPIWgUU1L5hZQAEMw4dQ9xs90QbW9PaQ66ug0PWn5I3NMpwyC6A3ReI8I/mudqIdLZdDT7YwTLoAiQy0CloXUwtaDyXgbFu5FAiQKHBwsn+oWfzUpI5rzTWEOhUNLuHD7eQJJTNyahGKN6ADi50P95DxN9KV0G7qXHsjZnZM7Gl08Y8sh5HKVgGG8Wi25zR4XnN182NVD5wNlphpaMpOlWmu+QyxprrBILTtqpbLGac497nNYGVNuFEMWGKOd4TXCt4tVw/RQUzmllWLRsWVlIppUb7FhOfZ1ghwcAvdFE854/PmdZyqhHZ8kQ2ckpNtiUmC5xufGhwHPjkabDnlrIYxvFo8q2ckZfEEUk5NrXHGPMOMSIeWjQ0DaVsSmYk8OG2TkyK+EJgubWv8Aq0U3AzUyi0eLwG+Y5n/J5W1xkvBqpsq6fekvsiKjx5uZB36M9wI8BvBh/VbQHrqqc+S36PYAoyG6jjrI0K8zuZmVYrm1bRrXFzmb/BaHUpZBDTSla4rGzMDKWDYLACeE7f4Vok46bh6Vu0sJLki7U0yjjbpXhef+GCVgRJotloDC+wQXEeC2l15wGn/ty6JkfIzZaGG4upeRgDpp2+pbmbGbXccuITW1ceHGfUXvp6hgP1Uk6Tfq9Le1a5W4XRHj9zh6rUyum34I17VhcFJxJCJjZ67TaetYTIPOABpStHs09ar6jF0lG3UB/hUfnge2hrrWQPFJfo8D8DVy7dUk3jJEw4gUa6A1xDmmh36HcaHG8LqWQvFYHR4P4Gqqx7lkFsbyEIXg9ghCEAIQhACEIQAhCEAKt7pHkid6HH/CVY1Ud1DKO9SD4VxM1agEHi3NO+HZdXRaCA4jkfddmpaXgy4lpeIJaGIUN79/DrIFkVsvArS6tFIN3c50f+JLdfdB9cRVGPKMY6zYaBdU2K06gFgisY00sA6P5RB2EXKEkuPI5Lt+3Sd+SSuyY99L+3Wd+SSuyP76o28Q76sAxobBIJFLq9aSHLscaNh2hiS2G80aMXUpWg5V6yxgvJ3c535JLbI/vrGd26c+SS39/wB9Ud8KHoa0/wBDgcaCtR6qp0SWYLiwA0aS10N4N+GI1EGt1yZZ56UXAbsszvm+9xy1uzYtVmPB1Ut0Wf8AbhOXfwkqaUpVsXRh8JUhkuwgusAULW13t5aC6tKkC65rjTTZOpJBl2OcG2BfhRjidgvUN55Cilwi+/t3nvkstsje+sUTdvnHODjKSxLcDSP76ozoTB8AcvBdcdRqNGxOfAYL7AocKw3CopiKihFQRjio6Ue8stzd2GZDXMEnLhr3Oe4B82Dacamh3yrb9AoE4bskzb3zuOWtWQwu/iPBFSAeHfidpVPbLsLSQytkEu/dvoBoqQLqm69MEOHfVoFPoE1x0jq2okkMlvlt12PDh7yyRlWw/ifxJGjGsS8XC5bZ3bpz5JLf3/fVHdAhtcWuaG0JBO9vxGgtIBHWERIEMXhrXA1vsPF4pUXjlGCkJtF3/bbOfJJb+/76c3dvnR/4kt/f99UbeIZHBDSaVLd7eDrOilAKknUEMgwiL7IPxTDf6wCFORll7O7nO/JJXZH99YoW7VNNBDZGUALi8izHpaNxPh6VSmwYYPDYGXVFYbzXVcL0joLMQwOAIBcGPpfWlajkKZILqN2eZFaSMo23ZtFgmGuNkUbUtiA3C5EPdqm24Skubw7hOmnXitPCiHWVSTDh1o1gdqNhwv5iszYDakFlNR3l5r6KqMkYJvObdNmJ6ViyjpaXgtjuY+K6EI1sljg8UtPIF4GjXrXprIo/hoP+hB/AF5IZAY4XsA0YAFen9zvLZncnQYzqW2gwY1kAC3DNmtBcKiy6n0kJLKhCEAIQhACEIQAkQkqgFRVJVISgFJXIt1PKO+zggg1EvDDSP/ZEo533bC6tMRwxpe40a1pc46mgVJ2LzzluedFdFjk0dFe5wroc93BHMKgdSAr5hmI8kMiPFSf3VK0+CcDoAOGtacWEam5wNacKlRffXluW+ILbNTCi0vDS19GDQBp08q13NGFH34XntQGGBCtizZivNCWBlKC6riRqwNRq2YoYo6+1Q+EGkA2DiK8tCtqLBIobL2jGtacHkv6+pPgSpiD93CivcKudYDnUYLq2ReLzjheEBozUGhq1r2NIDhvlC4tIxrQAioxASiEXttWYjiPDdi0Ns8Gt1Rc12JwA1LLBAqBEDzgSGuFaUwBvGI1aEkWC5tKte0WakGoqNBGsXIDBBdTgvLy0G09rXAX2bjeCKiuNMCdaR7HQ3X2obmG8UIcHCvWCKLYextKta+pFTV2JpdTCg502HDbfba91zqWXAcK+hONQgMToJshwa8N8AvNC23jQGlBdS68oh1fwaRHkNssANaUvIpTwaWjQU1604sNfhU1V060sVjbrDXi4WrTgeF8IilLuS/nKAwmrXEOtCpsubgaAirTddeBjpASRmaWhwaa0LqX0F9+GNOaqzQ2tobTXk0FkhwAB01BBrowpgmBt94cRqBoaaaHRpQCUc+po97uE57jwuDcKnTjWpOsJILvgvLy3wi1rgOEQBUVBFdGGAT44FTvYe0aLTgThfUgAY8nammgGDqkih5L6j1IBtXMNRaYaClLnUIuI03gjnBQ4CgshwubUktPCvqRcKC83X86yMhkUc5ry20L76XHwa66BEGC55sQ2vcTgxgc5xAv8EVJo2p6qoDEy+tbRIADcKVDhr0UDvQkoRUVN9xFbrsK0xWaIwDglrmua5wcCCCMLiCbiDauKQsIvIcbQJqdNcee+oQDX0tGzaABNmtK0qSK8qyMfEcaNMRxOgFxN3IE1jLWAO2nrKaKVvDtv59SA2LNl5FlzKmoEQUcAcAdov5F1jcLyrZiTEmTdEa2Zhj6TaMibQYf1SuSvDQQWse0Gt73gimFRQDC/YrDmdlTuSel5itGtitbEvu3t/AfXmDiepAenAUtViY5PBQDkJKoqgHITaoqgEQkRVAKmEoJTHuQFX3Rco71JPaDwo5EEcxvf90Eda43MQQ8UJIvrdzEfn6Arxulz++TDIIN0FlXee+/8IbtVMcFIIyJJf+x+1nurXdK/TdW6/g108lNKlIgWs9qAj3wCbjEcRhQ2cNWCQNc0ktivbWtbJaLjfTDBbbmrGWoDTME/GdXXwa01YUTIoOl7nchs7MFulq15sXDn/L9UBqWj8Z3NwPdSWj8Z33PdTiElEA0k/Gd9z3UlT8Z33PdTiE1AJ/U77nYkPnO+52JUUQDa/Sd9zsRXlceeztuCVIQgC0cLTubg9izwmG5zXubqIIBrhWtFgotuWHB5ie380ArmF3hPc6gNKkXVNonDGt6Z3P8ATd93sWxRFFAMAg0NWvc0jAtIBwpjRIJf6R+7dzXLYologNfub6bvu9izBl1Of0p4CUBAehswsr91SEGITVwYIcTXvkPgOPXSvWrKCuQbjeVLJjSpOqOwbGP/AOG1dbY5AZqoqmgpUA5CbVKgESFKmlAIStWaihrSTcACSeQLYcoXOB37p7Tg5jmmmoihQHIcpzRjxokU/wCY9zhyD4I6hQdS1HBR006bhOLRvMQC4OcIjXHnAuWuZ6b4uBtiKQSb2rA9qj3ZQmuLg7YiYZ+Y4uFtiIDdcxMLFpGfj8XC2xE0z0fi4W16A3SxaU+LwOQ/l2JO7o3Fw9r00zkY4w4R63qAa9EUWfuqLxUL76O6YvFQvvIDXokIWz3TF4qFtcjuiLxULa5AatEllbfdEXioW1yN/i8VC2uQGnRFFub/ABOKh7XI36JxUPa5AaVlbkiLiOWu0fol32JxUPa5OEWLxcPa5AZrKSyse+xfiM2vS75F+Iza5APsospodF+Iza5KN9+Iza5AOsoogMi/EZ9ZyeIEY/Bh/WcgJXNHKHc07BiVoLe9v8x/BNeYkHqXoWViVaF5zybkqK+I23YDbTS4NLy4it4XfMhRi5gqgJkJya1OCAVCEIBaIolQgGlqxxJdrriKrMhAREfN2Wfe6C09QWuc05TiG7Ap9IgIDvSlOIbsCTvRlOIbsCsCEBXu9CT4huwI70JPiG7ArChAV7vQk+IbsCO9CT4hmwKwoQFd70JPiG/VCO9CT4hv1QrEgoCvd6EnxDdgR3oSfEN2BWBCAr/ehJ8Q3YEd6MnxDfqhWBCAr/ejJ8Q3YEd6MnxDfqhWBKgK93oynEN2BL3pSnEN2BWBCAr/AHpSnEN2BL3pSnEN2BT6EBAd6cpxDdgS96kpxDdgU8hAQQzVleJbsCeM2JXiW7AppKgIqFkCXbhCaOoLfhy7W4CizIQDbKKJyEAlEJyEB//Z"
              alt="Laptop"
            />
            <h2>Laptop</h2>
            <p>₹45,999</p>
            <button>Add to Cart</button>
          </div>

          <div
            style={{
              backgroundColor: "#8c919c",
              padding: "15px",
              borderRadius: "10px",
              width: "250px",
            }}
          >
            <img
              src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSEhISERIVFhIXGBUXFxcVFRgWFRUVFhYWFxUVFxUZHiggGRolHhUXIzEhJSkrLi4uFx8zODMsNygtLisBCgoKDg0NFQ8PFSsdFRkrLysrKy0rKy0tKy0rKy0rKy0rNi0rKysrLTgrKy0rKysrLSsrLS0sLTcrNy0tKysrLf/AABEIAOEA4QMBIgACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAABQcEBggDAgH/xABHEAABAwICBwQHBQUFCAMAAAABAAIDBBEhMQUGBxJBUWETInGBIzJSkZKhsRRCYnLBY4LC0fBDU6Ky4SQzNHODk7O0CBcl/8QAFgEBAQEAAAAAAAAAAAAAAAAAAAEC/8QAGBEBAQEBAQAAAAAAAAAAAAAAAAERAiH/2gAMAwEAAhEDEQA/ALxREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERARR2m9MxUrN+Qkk4MY3F7zyaP1OAVY60V9VW9ySR0cbsoIXWBH7V5F3/JvRTWpza3LWDaNo+kJa6btJBmyEdobjgXX3WnoXBaXWbank2p6G7falmsfga0/5lXGlNHxQPwk322wJAGIz3eY64X+ajJtJcGqsrO/+3q+/wDw9KBy9Jf37w+izaXbHOCO1oo3DiWTuafJpYb+8KmXVxPFfIqzzQdHaJ2q0MthL2tO7L0rLt8d+MuAHV1lulJVxytD4ntew5OY4OafAjBchx1zhxUtobT8tO/fglfE/iWGwdy3mnuvHRwKDqxFVmqm1hrt2OvaGnITxg7nTtI8S3h3m3HRoVn087ZGtfG5rmOF2uaQ5rgciCMCEHoiIgIiICIiAiIgIiICIiAiIgIiICIiAo3T+mY6SEyyY8GtHrPccmj+fAAlSRKqnW2vNU/tL+iF2xDhu8X+LiL+G6pbiyNZ09rFUSufPI/d5Bv3RwaDmB4W63OKg9H19S8FoMkskxDGR4ue857rScQLC5xta98F9awvu5kYyJufAK1tlGrbYovtkjR2sgIjuMWQ34dXkXvyDFcNrTaHYzWVHpKuqjhJx3GMMzgORdvNaD4bw6lST9g8NsK6a/MxsI92H1VwIiKD0nsKqmC9PVQy9HtdCfKxeL+NloWn9U62i/4qnfG327B0R5ekbdvkTddcr5ewEEEAg4EHEEciEHGQavRt10HrdsipanekpLU02dmj0Dz1j+54stzsVSuntX6iil7GqiLH47pzY8D7zH5OGXUXFwEEfBUlq3HU3XSeideJ29ETd8Lidx3Mt9h34h5grTHRL5a8tKDq7VnWOCui7SB2IsHsdYPjdycPoRgeCmFyzq5p6WnlZLA8tlGA4h4ObHt+808vMWIBXRuq+sDKyIPFmyADtGXuWOtjbm3kUEyiIgIiICIiAiIgIiICIiAiIgIiINd170j2VNuNNnzOETegdcyH4A7HmQq901MMGjJosFJbT9JXrqaHhHEZDy3pXFvvAi/xLV6+e4JWc3prfGvxQmerEbTi50cTTyL3AfqulaaBsbGRsFmsaGtHJrRYD3Bc/bOYxJpKnvxlcf8AtxPeP8q6GWmRERAREQFgab0NBVxOgqYxJGeBzB4Oa4YtcOYxWeiDnDX3UObRru0aTLRkgNlt3oycAyUDAHgHDA9DYLTzAXeqF13U07JGOjka17HAtc1wBa5pFiCDgQVQG0fUl+jHGaAOdQvPiadxODHHMsP3XfunGxcFfNO4b8RxW5arazyU8rXh269udz3XN4td0wWnzOHrDjj1XhFhlgg611d07FWQiWLwc0+sx3Ij5g8QVKLnTUDW59NMHYkYNkZ/eM6fiGJHmMiV0LR1TJWMkjcHMeA5pHEHJB7IiICIiAiIgIiICIiAiIgIiIKE1+rN7TFUPY7Fg8Oxjd9XlR1ZP3SvPX5+7piv/wCZH84IrKOqam7UE/snP/6NN+eb/wBeVdBLnXZPLavpzylcPjhkZ/EuikBERAREQEREBeVXTMlY+ORofG8FrmuF2uaRYgjkvVEHMW0fU5+jKjdbd1LJcwvOJHOJ59pvPiLHnbUe0ywGHLj4rrXWnV+KvppKaYd12LXD1o3jFkjeoPvFwcCVyjp3RUtJUS084tJG7dNsiM2vb+FwII8UHzFKWkOGYV1bH9bQSKWR3deSY7/dlOLm9A7P81+LlRrHqS0LXmKQG5AuMQbEEG4IPAg43QdeIoTU7TgrKZkpt2g7kgHtgC5A4BwIcOjlNoCIiAiIgIiICIiAiIgIiIOctsFP2Wl5z/eshkHwCL6xFanJPgrQ/wDkJouz6OrAwIfA89R6SIf+ZVC6TBBtWzmo3auE8poCfDtGh3yJXTq5b2f6NqJ5Xmnjc8tG9fANG6b4uOHDLNdRtdcAjIoP1ERAREQEREBERAVW7dNUvtFP9uib6anae0tm+nzcT1Zi7wL+itJfL2AgggEEWIOIIOYIQcWg2XqHKe2hatHR9dLTgHsvXhPOF5O4LnMtILCeJZfitdagt3YxrJ2c4iee7LaM9H49kfeS398cley5B0BVmOVpBIucxmDwI6grq3V7SQqaaGfC72gutkHjuvHk4EeSCRREQEREBERAREQEREBERBr+vur/ANvoZ6cW7QjeiJyErO8y54AkWJ5OK5qo9GBpPbA7wJBYcN1wNiHcyCMvqutVTG1jVsQz/am2bFPfeOQbMBj8YF/EO5o1zm+vnZBWAVT4zk9tgOGHABW/ox14wOLbsPiw7t/MAHzXKdPrHJTy71O4tcMN+2P7oP1K27QO0WppN90R7Zj8ZGzFzrSWtvtfe9zYXGN7cDipF6srodzgBc4ALRtObVaCnJbG59Q79gAWD/qOIaR+W6p3Tes1bpA3nlduf3TSWRActwGzvF1z1UYQG5sHkSD87qsLUdtrF8KA7nM1He+Hs7fNS2i9sNFId2dksB5kCRnvZd3+FUZJKOHzz9/FeBcD0/mg620fpCKdgkgkZJGcnMcHDwuOPRZK5O0JpypopO1ppXMdhcDFjwPuvYcHD6cLFX5s+2hRaRHZvAiq2i7o7914Gb4icxzbmOoxIbqiIgIiIKx286u9vRtq2D0lMe9zMMhAf8J3XdAHc1z61q7KraVk0ckUg3o5GuY4Hi1wLXD3Fck1+gJYquWiJHaMkMQc7uiwOEhPIts7jmOKCNabOw4WNx14eK6M2M6R7SlkjJuWOa4dGyDL4mOPmqE0vox1O8xOdvFob3gCA67QbgHHjbyVs7CKg78jOBiJ+B7QP85QXIiIgIiICIiAiIgIiICIiAovWbQrK2lmppMA9uDuLHg7zHjqHAHyUoo3WPS7KOmmqZPVjaXWy3nZMYOrnFrR4oOTNMURjkex9g9j3skAOAfG4tfjyuDisqnrJi1ogp7tbkS0kE8Tc4fJeVVWOfJJM8NdLI98hJF2hz3FznBpwvcm1728csOeZzsXOJ8SSglH6Xq4/XiFurLfMWXmdNNkwc3cd8lGx1L2+q5w6Xw9y/Hva/1gAeYy9yCTaLr1+zX/AK+iiIpXQuAdi3gVs9CQ8AhBGmH3f1gV+wF7HNljcY5GEOY5ps5rhkQVMSU/G2HEfqsKemsenBBfezXXUaRhLZLNq4gBK0YB44SsHsniOBwysTuS5a0LpSSjqIqqD14ziMg9h9eN3Qj3GxzAXTOiNJR1MMVREbxyNDm88cwRwINwRwIKDMUTrFrDBRR78zsTfcY2xkeRwa39TYC+JWPrhrNHQQ77rOkdcRsv6xGZPJouLnqBmQudNZNZZaiR8kjy57sz04NA4NHAIN31h2jVdQS2OUU0fBsWMhH4pSLg/lDfNaHX0znOMjpHvebEvc9znkgAAl5NybADPgFCipJKmdGz7zS0qKw/tbmvDpAJRa1pbvFr5AnJXtsploZY4pKYMZUBj2Sxghrh3mm7oxmMBZwGPyFFV7F56Pe+ORj43uY9pu17SWua7gQRkqa6+RVds22mGoe2jryBUHuxy2DWzHgxzRg2Q8LYOywNgbRRBERAREQEREBERAREQFVu3zSJbTU1MDbtZC9w5siaMD+9Iw/uq0lSm3mS9VSt9mF7vieB/AgqaRixntUjI1YkrFRhuXwV7PavIhRGTRzNPo5PUOR9k8/BZOjp3U0vZv8AVJwP0KiypNre3hI/tYsRzLP9EVukWIuseWnzZwzb+o8voRyUfqrX9pHuu9ZuHlwU3M24uMxiP1HmLhBBOaRhaysjZHrO2nZU09Q60bGunjPK1hKwdSS0gcSXLRa+LJwyKxGjlmgytedZpKuZ8rza+DW3uGMF91o/U8SSVpcj7rIrJN5xUfM9B9GeynNATb1zyuFrQWxaustG93X9ApSPatOKRR5L4lN3LPgZkqMWtj9IbXBsCCDYhwsbg8DfiugNlmtxr6YsmP8AtUNmyftGm+5LbrYg9WngQqIe281ugC2jZxWGm0lC4GzJHdg/qJA3d/x7h8kHQqIiAiIgIiICIiAiIgKl9u0Nqmlf7UTx8Dwf41dCrDbpRXgpZwPUkdGeglZvXPnEB5oKXc1eEkd1luCnKVkUUQlsTcZ2u65wsOWOCCCi1dkc25IaeAde/nbJQtTAWOLXCzgbELa5dJTm8jGWibncZjxz92Sx9Y6USMbUMysA7wOR8sj5ckGqkL30dU9nI13DJ3VpwIXw5q8yERM0/wDs9Zb7j/ocj9PetyutTbQmphie0gPb3bnm02Hyspr7VK2JznNYXNAycbHra2HvRWS6zmvaPukj5BwHuIUW02Oa8dVatznT75u4uD/fcHywC9JhuvIA8/DD9EEDpVm694639+P6qHcblTGsbvSeLWn6j9FEMCD6aFs1Ozs4WN4kXPicVDaLpu0kaPujF3gP6spXSE9yg+KYXddS8YUdo9nFZksu6CTyuOqD60c3elJ4XPuAP+intFR+mjcOE0ZHi1zP1CidAxWBceA+bsT9B71sWrLN+WlHtyxH45Gk/VBf6IiAiIgIiICIiAiIgKB160OauhqIWi7y3eYOckZD2DzLbeankQcoFvTyOB9ykNEyA70L/Vde3jx/n5LYNqGgvsta9zRaKe8rOW8T6Vvk438HhagCQQRgRiPEIJekn3WSRyC5jBw9plv5fIheWgYSY3te30ZPdB4gjveWXzX1VygtZUNtvDuub7Q4t65+4rH0hptxwiG6PaPreQ4INarIN17257rnC/OxIWI4LOlasWRqqJ3VaXuSN5OB+IW/hUk+TCRvNpUFq66xkHPd+W8s2onsXflKisLVp9pnjm36OapHSLwJDj5eZUToI+n8j9R/JZ9dN6U2tmfH1ightYzeUfkb9XKPYFIaaicZCQCcgLC+QAWdo7R3ZASzDvfdZy/EevT+gHpTw9hHY/7x2Lug4NWDfecvuqqC4klftEzG5SCSh7rV5zuuWtvh6x6AL5dJxBwHBe2iod528cvWP5R6rfM/QoJKojeKd7WC8jmnDLF2HyH0W27KKd8tRTCRha6IFzr2xDG7rXYH2i1ay2brmrW2R6OtHLUuHrns2flZi4joXG37iCwkREBERAREQEREBERAREQa5r3q2K+ldGLCZvfiJ9sD1SfZcLg+IPBc8TROa5zXAtc0lrmnAtcDYgjgQQuqlXG03UU1F6ulbecD0kYzlAGDm/tAOH3gOYFwpZwXi9qynBeT2oMGVqxJQpGVqwpWqj10U/dLj0XnU1FyfcsbtbDBfrYza5RGVod268uPALJpO/LckW4nwWFStc64ja5xs5xDGlxDGDec4gZNAFyeC82VNslFbLLVxx+rifkoOsqy8kkrFdMSvndJSQ03rlZLH8FjAcF6l27hx+io9ybkNz5248gpjtBGwM+8cXfm5eAChqWQM7xz4dOvivWnPaG59Xjf32/n/qoJ/QdE+aRjGC8kzgxgPAHI9Bm4nkByXSeiNHtp4YoGeqxob4kZuPUm581X2yDVotb9vmbZz22gBzERzlI4F/D8P5lZqAiIgIiICIiAiIgIiICIiAiIg0vXLZ5BWkyxnsag5uAuyQ/tG8/xDHnfJVRpjUavpyd+mc9vtwgytPWze8B+YBdFog5PqKdzXFrhuuGbXd1w8WnFYklE9+DG4cSbD3dF1bpTQ9PUjdqIY5QMt9oJHgcx5LXZNmejSbiBzegmlt7i5BzwzRLY+9I4F3sjIeJW1arbNaqvcHvBp6W+Mjx33t5RMOf5zZuOG9krw0VqdQ0xDoqZgcMQ515HA8w55JB8FOoITVrVSkoIzHSwhu8LPee9JJ+d5xI6ZC+ACqbaFshex7qjRrd+Jxu6nHrRk5mL2mfhzHC+QvREHHZpwwlrwQ5pIc1wIc1wwLXNOII5Ffkjr5Cw5nBdK667OqTSV3vBiqbWE0eDjbISNykHjjbIhVLpLY7pCJx7NkdQ2+DmSNYbcy2VwA8AXIK/3vZx6nh4c14uw8Vauidj1dIR2zoadnEl3bS+AY2zB8XvXzNsQrg+zZ6VzL+s50rHEfkDHDy3kFV71yLmw5q1tl+z81hZUVLC2ibYsY4WNScxcH+y5n73hdbhqvsfpoC19Y/7S5uIjLd2Bp6suS/zNvwqygLYDJAAtgMl+oiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiAiIgIiICIiD//2Q=="
              alt="Headphones"
            />
            <h2>Headphones</h2>
            <p>₹1,999</p>
            <button>Add to Cart</button>
          </div>
        </div>
      </div>
    </>
  );
}

export function About() {
  return (
    <>
      <div
        style={{
          textAlign: "center",
          padding: "40px",
          backgroundColor: "#f9fbfd",
          margin: "20px",
          borderRadius: "10px",
        }}
      >
        <h1>About Us</h1>

        <p>
          Welcome to MyStore. We provide quality products at affordable
          prices with excellent customer service.
        </p>

        <h2>Why Choose Us?</h2>

        <ul style={{ listStyle: "none" }}>
          <li> Quality Products </li>
          <li> Fast Delivery </li>
          <li> Secure Payments </li>
          <li> 24/7 Support </li>
        </ul>
      </div>
    </>
  );
}

export function Contact() {
  return (
    <>
      <div
        style={{
          maxWidth: "600px",
          margin: "20px auto",
          padding: "20px",
          backgroundColor: "#8c919c",
          borderRadius: "10px",
          textAlign: "center",
        }}
      >
        <h1>Contact Us</h1>

        <input
          type="text"
          placeholder="Your Name"
          style={{ width: "90%", padding: "10px", margin: "10px" }}
        />

        <input
          type="email"
          placeholder="Your Email"
          style={{ width: "90%", padding: "10px", margin: "10px" }}
        />

        <textarea
          placeholder="Your Message"
          rows="5"
          style={{ width: "90%", padding: "10px", margin: "10px" }}
        ></textarea>

        <br />

        <button>Send Message</button>

        <p>
          contact@example.com
          <br />
          +91 9876543210
        </p>
      </div>
    </>
  );
}