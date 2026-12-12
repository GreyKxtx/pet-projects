// SPDX-License-Identifier: MIT
pragma solidity 0.8.17;

import "./Attack.sol";

contract Honeypot {
    Call private call;
    address private owner;

    constructor(address _call) {
        call = Call(_call);
        owner = msg.sender;
    }

    // явно функцию написал для примера, адрес может быть задан сразу в конструкторе
    function changeCall(address _new) public {
        require(msg.sender == owner, "Not an owner!");
        call = Call(_new);
    }

    function getWithdraw() public view returns(uint) {
        return call.callMe();
    }
}

contract Call {
    uint constant public a = 100;
    function callMe() external pure returns(uint) {
        return a;
    }
}


// SPDX-License-Identifier: MIT
pragma solidity 0.8.17;

contract Attack {
    uint constant public a = 1;
    function callMe() external pure returns(uint) {
        return a;
    }
}
