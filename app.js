App = {
  web3Provider: null,
  contracts: {},
  account: null,

  init: async function () {
    return await App.initWeb3();
  },

  initWeb3: async function () {
    // Connect to MetaMask
    if (window.ethereum) {
      App.web3Provider = window.ethereum;
      window.web3 = new Web3(window.ethereum);
      await window.ethereum.request({ method: "eth_requestAccounts" });
    } else {
      alert("Please install MetaMask!");
      return;
    }

    const accounts = await web3.eth.getAccounts();
    App.account = accounts[0];
    console.log("Account:", App.account);

    return App.initContract();
  },

  initContract: function () {
    fetch("Library.json")
      .then(response => response.json())
      .then(data => {
        App.contracts.Library = new web3.eth.Contract(
          data.abi,
          data.networks[Object.keys(data.networks)[0]].address
        );

        return App.bindEvents();
      });
  },

  bindEvents: function () {
    document.getElementById("addBookBtn").onclick = App.addBook;
    document.getElementById("issueBookBtn").onclick = App.issueBook;
    document.getElementById("returnBookBtn").onclick = App.returnBook;
  },

  addBook: async function () {
    const id = document.getElementById("bookId").value;
    const name = document.getElementById("bookName").value;

    await App.contracts.Library.methods
      .addBook(id, name)
      .send({ from: App.account });

    alert("Book Added Successfully!");
  },

  issueBook: async function () {
    const id = document.getElementById("bookId").value;

    await App.contracts.Library.methods
      .issueBook(id)
      .send({ from: App.account });

    alert("Book Issued!");
  },

  returnBook: async function () {
    const id = document.getElementById("bookId").value;

    await App.contracts.Library.methods
      .returnBook(id)
      .send({ from: App.account });

    alert("Book Returned!");
  }
};

window.addEventListener("load", function () {
  App.init();
});